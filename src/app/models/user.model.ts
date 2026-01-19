export class User {
    constructor(
        public id: string,
        public userName: string,
        public password: string,
        public name: string = null,
        public email: string = null,
        public phoneNumber: string = null,
        public role: string = null,
        public profilePicture: string = null,
        public position: string = null
    ){}
}