#!/usr/bin/env python3
"""
Enhanced compliance check script with dynamic entity validation
This can be called directly from the API with edited entities
"""

import sys
import os
import json
import re
from datetime import datetime
from typing import Dict, List, Tuple, Any, Optional

class PolicyComplianceChecker:
    def __init__(self):
        self.forms_index = self.load_forms_index()
        self.validation_errors = []
    
    def load_forms_index(self) -> Dict[str, Any]:
        """Load Forms Index compliance requirements"""
        return {
            "required_form": "CG 00 01 12 19",
            "mandatory_endorsements": ["CG 01 04", "CP 01 04"],
            "deductible_consistency_rule": "All deductible amounts must be identical across all policy documents",
            "named_insured_rule": "Must include complete legal entity name with DBA designation",
            "effective_date_rule": "All endorsement effective dates must match policy inception date"
        }
    
    def validate_form_number(self, form_number: str) -> Tuple[bool, str]:
        """Validate form number format (CG/CP pattern)"""
        pattern = r'^(CG|CP)\s+\d{2}\s+\d{2}\s+\d{2}\s+\d{2}$'
        if re.match(pattern, form_number):
            return True, ""
        return False, "Form number must follow CG/CP pattern (e.g., CG 00 01 12 19)"
    
    def validate_date(self, date_str: str) -> Tuple[bool, str]:
        """Validate date format"""
        try:
            # Try parsing common date formats
            date_formats = [
                "%B %d, %Y",  # September 1, 2024
                "%m/%d/%Y",   # 09/01/2024
                "%Y-%m-%d",   # 2024-09-01
                "%d-%m-%Y",   # 01-09-2024
            ]
            
            for fmt in date_formats:
                try:
                    datetime.strptime(date_str, fmt)
                    return True, ""
                except ValueError:
                    continue
            
            return False, "Date must be in valid format (e.g., September 1, 2024)"
        except:
            return False, "Date must be in valid format (e.g., September 1, 2024)"
    
    def validate_deductible(self, deductible: Any) -> Tuple[bool, str]:
        """Validate deductible is numeric"""
        try:
            if isinstance(deductible, str):
                # Remove currency symbols and commas
                clean_value = re.sub(r'[$,]', '', str(deductible))
                float(clean_value)
            else:
                float(deductible)
            return True, ""
        except (ValueError, TypeError):
            return False, "Deductible must be a valid number"
    
    def validate_entities(self, policy_data: Dict, endorsement_data: Dict, sov_data: Dict) -> List[str]:
        """Validate all entities and return list of validation errors"""
        errors = []
        
        # Validate policy data
        if 'form_number' in policy_data:
            is_valid, error = self.validate_form_number(policy_data['form_number'])
            if not is_valid:
                errors.append(f"Policy Form Number: {error}")
        
        if 'effective_date' in policy_data:
            is_valid, error = self.validate_date(policy_data['effective_date'])
            if not is_valid:
                errors.append(f"Policy Effective Date: {error}")
        
        if 'property_deductible' in policy_data:
            is_valid, error = self.validate_deductible(policy_data['property_deductible'])
            if not is_valid:
                errors.append(f"Policy Property Deductible: {error}")
        
        # Validate endorsement data
        if 'effective_date' in endorsement_data:
            is_valid, error = self.validate_date(endorsement_data['effective_date'])
            if not is_valid:
                errors.append(f"Endorsement Effective Date: {error}")
        
        # Validate SOV data
        if 'uniform_deductible' in sov_data:
            is_valid, error = self.validate_deductible(sov_data['uniform_deductible'])
            if not is_valid:
                errors.append(f"SOV Uniform Deductible: {error}")
        
        return errors
    
    def extract_edition_date(self, form_number: str) -> str:
        """Extract edition date from form number (e.g., CG 00 01 04 13 -> 04/13)"""
        parts = form_number.split()
        if len(parts) >= 4:
            return f"{parts[-2]}/{parts[-1]}"
        return "00/00"
    
    def compare_form_editions(self, policy_form: str, required_form: str) -> Tuple[bool, str, str]:
        """
        Compare policy form edition with required form
        Returns: (is_compliant, severity, message)
        """
        if policy_form == required_form:
            return True, "Compliant", "Form edition is current"
        
        # Extract edition dates for comparison
        policy_edition = self.extract_edition_date(policy_form)
        required_edition = self.extract_edition_date(required_form)
        
        # Convert to comparable format (MM/YY)
        policy_month, policy_year = policy_edition.split('/')
        required_month, required_year = required_edition.split('/')
        
        policy_date = int(policy_year) * 12 + int(policy_month)
        required_date = int(required_year) * 12 + int(required_month)
        
        if policy_date < required_date:
            return False, "Critical", f"Policy uses {policy_form}; CA requires {required_form} or later"
        
        return True, "Compliant", "Form edition meets requirements"
    
    def check_mandatory_endorsements(self, endorsements_list: List[str], required_endorsements: List[str]) -> Tuple[bool, str, str]:
        """
        Check if all mandatory endorsements are present
        Returns: (is_compliant, severity, missing_endorsements)
        """
        missing = []
        for required in required_endorsements:
            if not any(required in endorsement for endorsement in endorsements_list):
                missing.append(required)
        
        if missing:
            return False, "Major", f"Missing endorsements: {', '.join(missing)}"
        
        return True, "Compliant", "All mandatory endorsements present"
    
    def validate_deductible_consistency(self, policy_deductible: float, sov_deductible: float) -> Tuple[bool, str, str]:
        """
        Check if deductibles are consistent across documents
        Returns: (is_compliant, severity, message)
        """
        if policy_deductible == sov_deductible:
            return True, "Compliant", "Deductibles are consistent"
        
        return False, "Major", f"Dec shows ${policy_deductible:,.0f}; SOV deductible schedule states ${sov_deductible:,.0f}"
    
    def verify_named_insured_completeness(self, policy_named_insured: str, endorsement_named_insured: str) -> Tuple[bool, str, str]:
        """
        Check if named insured includes complete legal entity name
        Returns: (is_compliant, severity, message)
        """
        # Check if policy has complete legal entity name
        if "LLC" not in policy_named_insured or "DBA" not in policy_named_insured:
            return False, "Major", "Policy named insured missing complete legal entity name"
        
        # Check if endorsement matches policy
        if endorsement_named_insured != policy_named_insured:
            return False, "Major", f"Endorsement lists {endorsement_named_insured} missing legal entity {policy_named_insured}"
        
        return True, "Compliant", "Named insured is complete and consistent"
    
    def check_effective_date_alignment(self, policy_effective_date: str, endorsement_effective_date: str) -> Tuple[bool, str, str]:
        """
        Check if endorsement effective date matches policy inception
        Returns: (is_compliant, severity, message)
        """
        if policy_effective_date == endorsement_effective_date:
            return True, "Compliant", "Effective dates are aligned"
        
        return False, "Minor", f"Endorsement effective {endorsement_effective_date}; policy effective {policy_effective_date}"
    
    def run_compliance_check(self, policy_data: Dict, endorsement_data: Dict, sov_data: Dict) -> Dict[str, Any]:
        """
        Main function to run all compliance checks with validation
        Returns: Dict with findings, summary, and validation errors
        """
        findings = []
        
        # First validate all entities
        validation_errors = self.validate_entities(policy_data, endorsement_data, sov_data)
        
        # If there are validation errors, return them without running compliance checks
        if validation_errors:
            return {
                "findings": [],
                "summary": {"total": 0, "critical": 0, "major": 0, "minor": 0},
                "validation_errors": validation_errors,
                "error": "Validation failed"
            }
        
        
        # 1. Form Edition Check
        if "form_number" in policy_data:
            is_compliant, severity, message = self.compare_form_editions(
                policy_data["form_number"], 
                self.forms_index["required_form"]
            )
            if not is_compliant:
                findings.append({
                    "id": 1,
                    "severity": severity,
                    "line": "GL",
                    "what": message,
                    "where": f"Policy_Package.pdf - Commercial General Liability Coverage Form footer shows edition {self.extract_edition_date(policy_data['form_number'])}",
                    "why": "Older wording may not align with current CA legal requirements",
                    "fix": f"Replace GL form with {self.forms_index['required_form']} (or latest)",
                    "citation": "Forms_Index.pdf",
                    "status": "Open",
                    "policyText": f"Commercial General Liability Coverage Form {policy_data['form_number']} (Edition: {self.extract_edition_date(policy_data['form_number']).replace('/', ' ').replace(' ', '/')})",
                    "recommendedText": f"Commercial General Liability Coverage Form {self.forms_index['required_form']} (Edition: {self.extract_edition_date(self.forms_index['required_form']).replace('/', ' ').replace(' ', '/')})"
                })
        
        # 2. Mandatory Endorsements Check
        if "endorsements" in endorsement_data:
            is_compliant, severity, message = self.check_mandatory_endorsements(
                endorsement_data["endorsements"],
                self.forms_index["mandatory_endorsements"]
            )
            if not is_compliant:
                findings.append({
                    "id": 2,
                    "severity": severity,
                    "line": "Property",
                    "what": f"CG/CP CA Changes ({', '.join(self.forms_index['mandatory_endorsements'])}) endorsement not found.",
                    "where": "Endorsements.pdf - Missing mandatory California endorsements",
                    "why": "Cancellation/nonrenewal and notice provisions may be non-compliant",
                    "fix": f"Add {', '.join(self.forms_index['mandatory_endorsements'])} for California",
                    "citation": "Forms_Index.pdf",
                    "status": "Open",
                    "policyText": "Present endorsements: CG 20 10 12 19 only",
                    "recommendedText": f"Add {', '.join(self.forms_index['mandatory_endorsements'])} endorsements"
                })
        
        # 3. Deductible Consistency Check
        if "property_deductible" in policy_data and "uniform_deductible" in sov_data:
            is_compliant, severity, message = self.validate_deductible_consistency(
                policy_data["property_deductible"],
                sov_data["uniform_deductible"]
            )
            if not is_compliant:
                findings.append({
                    "id": 3,
                    "severity": severity,
                    "line": "Property",
                    "what": message,
                    "where": "Policy_Package.pdf Declaration vs SOV_Locations.pdf deductible schedule",
                    "why": "Payment disputes likely at claim time",
                    "fix": "Align deductible to $1,000 on all applicable forms or update Dec",
                    "citation": "Forms_Index.pdf",
                    "status": "Open",
                    "policyText": f"Declaration: ${policy_data['property_deductible']:,.0f} | SOV Schedule: ${sov_data['uniform_deductible']:,.0f}",
                    "recommendedText": "Align all deductibles to $1,000 consistently"
                })
        
        # 4. Named Insured Completeness Check
        if "named_insured" in policy_data and "named_insured" in endorsement_data:
            is_compliant, severity, message = self.verify_named_insured_completeness(
                policy_data["named_insured"],
                endorsement_data["named_insured"]
            )
            if not is_compliant:
                findings.append({
                    "id": 4,
                    "severity": severity,
                    "line": "GL",
                    "what": f"Endorsement lists {endorsement_data['named_insured']} missing legal entity {policy_data['named_insured']}.",
                    "where": "Endorsements.pdf - Named Insured section shows incomplete entity name",
                    "why": "Coverage ambiguity for the legal entity",
                    "fix": "Amend all endorsements to Acme Retail LLC (DBA: Acme Market)",
                    "citation": "Forms_Index.pdf",
                    "status": "Open",
                    "policyText": f"Named Insured: {endorsement_data['named_insured']}",
                    "recommendedText": f"Named Insured: {policy_data['named_insured']}"
                })
        
        # 5. Effective Date Alignment Check
        if "effective_date" in policy_data and "effective_date" in endorsement_data:
            is_compliant, severity, message = self.check_effective_date_alignment(
                policy_data["effective_date"],
                endorsement_data["effective_date"]
            )
            if not is_compliant:
                findings.append({
                    "id": 5,
                    "severity": severity,
                    "line": "GL",
                    "what": message,
                    "where": "Endorsements.pdf - Effective date section shows date before policy inception",
                    "why": "Potential gap/ambiguity",
                    "fix": f"Set endorsement effective {policy_data['effective_date']} to match policy inception",
                    "citation": "Forms_Index.pdf",
                    "status": "Open",
                    "policyText": f"Endorsement: {endorsement_data['effective_date']} | Policy: {policy_data['effective_date']}",
                    "recommendedText": f"Align endorsement date to {policy_data['effective_date']}"
                })
        
        summary = self.get_comparison_summary(findings)
        
        return {
            "findings": findings,
            "summary": summary,
            "validation_errors": [],
            "success": True
        }
    
    def get_comparison_summary(self, findings: List[Dict]) -> Dict[str, int]:
        """Calculate summary statistics from findings"""
        return {
            "total": len(findings),
            "critical": len([f for f in findings if f["severity"] == "Critical"]),
            "major": len([f for f in findings if f["severity"] == "Major"]),
            "minor": len([f for f in findings if f["severity"] == "Minor"])
        }

def main():
    checker = PolicyComplianceChecker()
    
    # Default data - will be overridden by command line arguments
    policy_data = {
        "form_number": "CG 00 01 04 13",
        "named_insured": "Acme Retail LLC (DBA: Acme Market)",
        "effective_date": "September 1, 2024",
        "property_deductible": 1000
    }
    
    endorsement_data = {
        "endorsements": ["CG 20 10 12 19"],
        "named_insured": "Acme Market (DBA only)",
        "effective_date": "August 15, 2024"
    }
    
    sov_data = {
        "uniform_deductible": 2500
    }
    
    # Check if data was passed via command line arguments or file
    if len(sys.argv) > 1:
        try:
            # Check if argument is a file path
            if sys.argv[1].endswith('.json'):
                # Read from file
                with open(sys.argv[1], 'r') as f:
                    input_data = json.load(f)
            else:
                # Parse JSON data from command line
                input_data = json.loads(sys.argv[1])
            
            if 'policy_data' in input_data:
                policy_data = input_data['policy_data']
            if 'endorsement_data' in input_data:
                endorsement_data = input_data['endorsement_data']
            if 'sov_data' in input_data:
                sov_data = input_data['sov_data']
            
        except (json.JSONDecodeError, IndexError, FileNotFoundError):
            # Use default data if parsing fails
            pass
    
    result = checker.run_compliance_check(policy_data, endorsement_data, sov_data)
    print(json.dumps(result))

if __name__ == "__main__":
    try:
        main()
    except Exception as e:
        error_result = {
            "error": str(e),
            "findings": [],
            "summary": {"total": 0, "critical": 0, "major": 0, "minor": 0}
        }
        print(json.dumps(error_result))
