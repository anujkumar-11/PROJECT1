class ApiResponse {
    constructor(statueCode,data,message ="Success"){
        this.statueCode = statueCode
        this.data = data
        this.message= message
        this.success = statueCode <400
    }
}

export {ApiResponse}