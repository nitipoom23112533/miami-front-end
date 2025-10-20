export interface Project{
    name: string,
    year: number

}
export class ProjectData {
    id: number = 0;
    name: string = '';
    year: number = 0;
    description: string = '';
    status: string = '';
    directors: { uid: string, fullname: string }[] = [];
    owners: { uid: string, fullname: string }[] = [];
    createdAt: Date = new Date();
    createdBy: string = '';
    updatedAt: Date = new Date();
    updatedBy: string = '';
;
}