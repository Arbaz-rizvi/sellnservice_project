export interface SubsectionCategory {
    id: number;
    image: string;
    question_of_subquestion: string;
    subsection_category: number;
    weightage: number;
}
export interface QuestionProps {
    id: number;
    image: string;
    sub_question: string;
    subsection_category: SubsectionCategory[]; 
    weightage: number;
}

export type Location = {
    id: number;
    name: string;
    weightage: number;
    image: string;
    add: boolean;
};

export type LocationState = {
    results: Location[] | undefined,
    success?: boolean;
    error: string | null;
    loading: boolean;
}

export const initialQuestion: QuestionProps = {
    id: 0,
    image: "",
    sub_question: "",
    subsection_category: [],
    weightage: 0,
};

export interface DeviceChildReport {
    id: number;
    image: string;
    question_of_subquestion: string;
    selected?: boolean;
    subsection_category: number;
    weightage: number;
}
export interface DeviceReport {
    child: DeviceChildReport[] | [];
    image: string;
    parentId: number;
    question: string;
    weightage: number;
}
