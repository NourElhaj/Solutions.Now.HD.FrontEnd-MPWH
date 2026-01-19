
export class TicketAlert {
    constructor(
        public id: number = null,
        public ticketId: number,
        public organization: number,
        public description: string,
        public createdAt: string = null,
        public createdBy: string = null
    ){} 
}