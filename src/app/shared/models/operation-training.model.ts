export class Training {
    project_id : string = ""
    meeting_date : string = ""
    meeting_time : string = ""
    is_online : boolean = true
    ms_link : string = ""
    is_onsite : boolean = true
    is_room1 : boolean = true
    is_room2 : boolean = true
    is_room3 : boolean = true
    is_room4 : boolean = true
    is_other : boolean = true
    other : string = ""
    file: File[] = [];
    note : string = ""
    is_bypass : boolean = true
    is_cancel : boolean = true
    file_path : PathShow[] = []
    detail_on_change : string = ""

}
export interface Path {
  path: string;
  file_name: string;
}

export interface PathShow {
  path: string;
  file_name: string;
  number : number;
  is_new : boolean;
  is_sign : boolean;
  is_training : boolean;
  is_revised : boolean;


}