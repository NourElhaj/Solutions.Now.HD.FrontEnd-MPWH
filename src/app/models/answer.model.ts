
export class Answer {
    constructor(
        public id: number = null,
        public questionId: number,
        public answerName: string,
        public attachementFile: File,
        public attachement: string = null
    ){} 
}