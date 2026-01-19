
export class ApprovalHistories {
    constructor(
        public id: number,
        public requestSerial: number,
        public requestType: number,
        public createdDate: string,
        public actionBy: string,
        public actionDate: string,
        public expiredDate: string,
        public status: string,
        public step: number,
        public url: string,
        public seen: number,
        public form: string,
        public attachementFile: File = null,
        public attachement: string = null,
        public note: string,
        public createdAt: string = null,
        public createdBy: string = null,
    ){} 
}