// inspection.utils.ts

import { ParentQuestion } from "@/app/states/deviceReportState";
import { DeviceReport } from "@/app/states/questionnaireState";

export const updateDeviceReport = (
  prevParent: DeviceReport[],
  device_question: ParentQuestion,
  if_yes: boolean
) => {
  let newData;

  if (prevParent.length > 0) {
    newData = [
      {
        question: if_yes ? device_question?.if_yes : device_question?.if_no,
        parentId: 0,
        weightage: if_yes ? 0 : device_question?.weightage,
        image: device_question.prop_image || "",
        child: [],
      },
      ...prevParent.slice(1),
    ];
  } else {
    newData = [
      {
        question: if_yes ? device_question?.if_yes : device_question?.if_no,
        parentId: 0,
        weightage: if_yes ? 0 : device_question?.weightage,
        image: device_question.prop_image || "",
        child: [],
      },
    ];
  }

  return newData;
};