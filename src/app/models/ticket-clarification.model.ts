
export class TicketClarification {
    constructor(
        public id: number,
        public ticketId: number,
        public request: string,
        public response: string = null,
        public createdAt: string = null,
        public createdBy: string = null
    ){} 
}