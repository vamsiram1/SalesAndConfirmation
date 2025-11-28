import React, { useState, useEffect, useCallback } from 'react';
import CollegeAcademicConfForms from '../../../components/COLLEGE-SALE-CONFIRMATION/college-application-conf/college-academic-conf/CollegeOrientInfoForms.jsx';
import CollegeConceInfoForms from '../../../components/COLLEGE-SALE-CONFIRMATION/college-application-conf/college-conce-info-forms/CollegeConceInfoForms';
import ApplicationSaleAndConfTopSec from '../../../widgets/ApplicationSaleAndConTopSection/ApplicationSaleAndConfTopSec';
import Button from '../../../widgets/Button/Button';
import ButtonRightArrow from '../../../assets/school-sale-conf-assets/ButtonRightArrow';
import styles from './CollegeAppConfContainer.module.css';

const CollegeAppConfContainer = ({ onBack, onProceedToPayment, detailsObject, overviewData }) => {
  // Form data state for college application confirmation
  const [formData, setFormData] = useState({
    // Academic Year Info (from widget) - will be auto-populated
    academicYear: "",
    academicYearId: "",
    // Concession Info
    firstYearConcession: "",
    firstYearConcessionTypeId: "", // Concession type ID for "1st year"
    secondYearConcession: "",
    secondYearConcessionTypeId: "", // Concession type ID for "2nd year"
    referredBy: "",
    description: "",
    authorizedBy: "",
    concessionReason: "",
    concessionWrittenOnApplication: false,
    concessionAmount: "",
    concessionReferredBy: "",
    reason: "",
  });

  // State to store academic form data (orientation info)
  const [academicFormData, setAcademicFormData] = useState({
    cityId: null,
    branchId: null,
    joiningClassId: null,
    orientationId: null,
    courseNameId: null,
    studentTypeId: null,
  });

  // Dynamic auto-population utility function
  const autoPopulateFormFields = (overviewData, formData, academicFormData, setFormData, setAcademicFormData) => {
    if (!overviewData) return;

    console.log('🔄 Starting dynamic auto-population with overviewData:', overviewData);

    // Define field mapping between overview and form fields
    const formFieldMappings = {
      // Academic/Orientation fields - populate academicFormData
      academicFields: {
        'cityName': 'selectedCityName',
        'cityId': 'cityId',
        'branchName': 'selectedBranchName',
        'campusName': 'selectedBranchName',
        'branchId': 'branchId',
        'campusId': 'branchId',
        'className': 'selectedClassName', 
        'joiningClassName': 'selectedClassName',
        'classId': 'joiningClassId',
        'joiningClassId': 'joiningClassId',
        'orientationName': 'selectedCourseName',
        'courseName': 'selectedCourseName',
        'orientationId': 'orientationId',
        'courseId': 'orientationId',
        'studentTypeName': 'selectedStudentType',
        'studentTypeId': 'studentTypeId',
        'orientationStartDate': 'courseStartDate',
        'courseStartDate': 'courseStartDate',
        'orientationEndDate': 'courseEndDate', 
        'courseEndDate': 'courseEndDate',
        'orientationFee': 'courseFee',
        'courseFee': 'courseFee'
      },
      // General form fields - populate formData
      generalFields: {
        'academicYear': 'academicYear',
        'academicYearId': 'academicYearId',
        'academicYearName': 'academicYear'
      }
    };

    // Auto-populate general form fields
    const updatedFormData = { ...formData };
    let formDataChanged = false;

    Object.entries(formFieldMappings.generalFields).forEach(([overviewField, formField]) => {
      if (overviewData[overviewField] !== undefined && overviewData[overviewField] !== null && overviewData[overviewField] !== '') {
        if (updatedFormData[formField] !== overviewData[overviewField]) {
          updatedFormData[formField] = overviewData[overviewField];
          formDataChanged = true;
          console.log(`✅ Auto-populated ${formField}:`, overviewData[overviewField]);
        }
      }
    });

    if (formDataChanged) {
      setFormData(updatedFormData);
    }

    // Auto-populate academic form fields (for the orientation form)
    const updatedAcademicFormData = { ...academicFormData };
    let academicDataChanged = false;

    Object.entries(formFieldMappings.academicFields).forEach(([overviewField, formField]) => {
      if (overviewData[overviewField] !== undefined && overviewData[overviewField] !== null && overviewData[overviewField] !== '') {
        if (updatedAcademicFormData[formField] !== overviewData[overviewField]) {
          updatedAcademicFormData[formField] = overviewData[overviewField];
          academicDataChanged = true;
          console.log(`✅ Auto-populated academic ${formField}:`, overviewData[overviewField]);
        }
      }
    });

    if (academicDataChanged) {
      setAcademicFormData(updatedAcademicFormData);
    }
  };

  // Auto-populate academic year and ID when detailsObject is available
  useEffect(() => {
    if (detailsObject?.academicYear || detailsObject?.academicYearId) {
      setFormData((prev) => ({
        ...prev,
        academicYear: detailsObject?.academicYear || prev.academicYear,
        academicYearId: detailsObject?.academicYearId || prev.academicYearId,
      }));
      console.log('✅ Auto-populated Academic Year:', detailsObject?.academicYear);
      console.log('✅ Auto-populated Academic Year ID:', detailsObject?.academicYearId);
    }
  }, [detailsObject?.academicYear, detailsObject?.academicYearId]);

  // Dynamic auto-population when overviewData is available
  useEffect(() => {
    autoPopulateFormFields(overviewData, formData, academicFormData, setFormData, setAcademicFormData);
  }, [overviewData]); // Only depend on overviewData to avoid infinite loops

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({ 
      ...prev, 
      [name]: type === 'checkbox' ? checked : value 
    }));
  };

  // Callback to update academic form data from CollegeOrientInfoForms
  const handleAcademicFormDataChange = useCallback((data) => {
    setAcademicFormData((prev) => {
      // Only update if data actually changed to prevent infinite loops
      const hasChanges = 
        prev.cityId !== data.cityId ||
        prev.branchId !== data.branchId ||
        prev.joiningClassId !== data.joiningClassId ||
        prev.orientationId !== data.orientationId ||
        prev.courseNameId !== data.courseNameId ||
        prev.studentTypeId !== data.studentTypeId;
      
      if (hasChanges) {
        return { ...prev, ...data };
      }
      return prev;
    });
  }, []);

  const handleProceedToPaymentClick = () => {
    console.log("🔍 ===== PROCEEDING TO PAYMENT ======");
    console.log("Form Data (Concession Info):", formData);
    console.log("Academic Form Data (Orientation Info):", academicFormData);
    console.log("  - First Year Concession:", formData.firstYearConcession);
    console.log("  - First Year Concession Type ID:", formData.firstYearConcessionTypeId);
    console.log("  - Second Year Concession:", formData.secondYearConcession);
    console.log("  - Second Year Concession Type ID:", formData.secondYearConcessionTypeId);
    console.log("  - Concession Reason:", formData.concessionReason);
    console.log("  - Authorized By:", formData.authorizedBy);
    console.log("  - Referred By:", formData.referredBy);
    console.log("=====================================");
    
    if (onProceedToPayment) {
      // Pass form data and academic form data to parent
      onProceedToPayment(formData, academicFormData);
    }
  };

  return (
    <div className={styles.container}>
      <ApplicationSaleAndConfTopSec step={2} onBack={onBack}  title="Application Confirmation"  detailsObject={detailsObject}/>
      
      <div className={styles.contentContainer}>
        <CollegeAcademicConfForms 
          academicYear={detailsObject?.academicYear}
          academicYearId={detailsObject?.academicYearId}
          onDataChange={handleAcademicFormDataChange}
          overviewData={overviewData}
          prePopulatedData={academicFormData}
        />
        <CollegeConceInfoForms 
          formData={formData} 
          onChange={handleChange}
          academicYear={detailsObject?.academicYear}
          academicYearId={detailsObject?.academicYearId}
          overviewData={overviewData}
        />

        {/* Bottom Action Buttons */}
        <div className={styles.bottomActions}>
          <Button
            buttonname="Proceed to payment"
            righticon={<ButtonRightArrow />}
            variant="primary"
            width="220px"
            onClick={handleProceedToPaymentClick}
          />
        </div>
      </div>
    </div>
  );
};

export default CollegeAppConfContainer;
