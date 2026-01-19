import { Answer } from "./answer.model";

export class Question {
    constructor(
        public id: number,
        public serialNumber: number,
        public questionName: string,
        public answers: Answer[] = []
    ){} 
}