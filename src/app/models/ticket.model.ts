
export class Ticket {
    constructor(
        public id: number= null,
        public organization: number= null,
        public formId: number= null,
        public itemNumber: number= null,
        public category: number = null,
        public categoryDetails: number = null,
        public categoryOther: string,
        public operationName: number,
        public repate: number,
        public criticalRate: number,
        public createdAt: string,
        public createdBy: string,
        public summary: string = null,
        public description: string = null,
        public attachementFile: File = null,
        public attachement: string = null,
        public status: number = null,
        public urlProblem: number = null,
        public osType: string = null,
        public osVersion: string = null,
        public phoneNumber: string = null,
        public priority: string = null,
        public effect: string = null,
        public rate: string = null,
        public firstOrganization: string = null
    ){} 
}