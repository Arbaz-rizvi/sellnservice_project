export type SubChildQuestion = {
    id: number;
    question_of_subquestion: string;
    image: string;
    weightage: number;
    subsection_category: number;
}

export type ChildQuestion = {
    id: number;
    sub_question: string;
    image: string | null;
    weightage: number;
    subsection_category: SubChildQuestion[]
}

export type ParentQuestion = {
    id: number;
    prop_image: string;
    question_prod: string | null;
    question_brand: string;
    question: string;
    if_yes: string;
    if_no: string;
    weightage: number;
    specialsubquestion: ChildQuestion[] | []
}
export type DeviceQuestion = {
    questionnaire: ParentQuestion
}

