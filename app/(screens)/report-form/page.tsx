import { NewReportForm } from '@/app/components/NewReportForm/NewReportForm';
// import { ReportForm } from '@/app/components/ReportForm/ReportForm';
import React from 'react'

export async function generateMetadata() {
  return {
    alternates: {
      canonical: "https://www.sellnservice.com/report-form",
    },
  };
}

const Report = () => {
  return (
    <div className='full-page-container'>
      {/* <ReportForm /> */}
      <NewReportForm/>
    </div>
  )
}
export default Report ;
