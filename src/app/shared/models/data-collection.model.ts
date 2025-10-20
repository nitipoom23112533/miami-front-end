export interface DataCollection {
    project_id : string
    is_start : boolean
    quota : number
    day : number
    start_date : string
    is_completed : boolean
    completed : number
    completed_date : string
}

export interface DashboardLogs {
    project_id :string
    mn : number
    qc : number
    qa : number
    fw : number
    de : number
    da : number
    doc : number
    doc_reject : number
}

export interface SsAndFsResponses {
    id : number
    project_id : string
    status : string

}