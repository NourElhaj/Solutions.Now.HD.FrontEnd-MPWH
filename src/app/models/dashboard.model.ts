
export class DashboardDto {
    constructor(
        public newTickets: number,
        public closedTickets: number,
        public pausedTickets: number,
        public solvedTickets: number,
        public serviceTickets: number,
        public networkTickets: number,
        public programmingTickets: number,
        public cmisTickets: number,
        public newTicketsRatio: number,
        public closedTicketsRatio: number,
        public pausedTicketsRatio: number,
        public solvedTicketsRatio: number,
        public serviceTicketsRatio: number,
        public networkTicketsRatio: number,
        public programmingTicketsRatio: number,
        public cmisTicketsRatio: number,
    ){} 
}
