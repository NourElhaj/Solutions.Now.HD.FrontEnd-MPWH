
export class TicketSolution {
    constructor(
        public id: number = null,
        public ticketId: number = null,
        public specialization: number = null,
        public organization: number = null,
        public status: number = null,
        public rejectReason: string = null,
        public notes: string = null,
        public attachementFile: File = null,
        public attachement: string = null,
        public priority: number = null,
        public createdAt: string = null,
        public createdBy: string = null,
        public lastModifiedAt: string = null,
        public lastModifiedBy: string = null,
    ){} 
}