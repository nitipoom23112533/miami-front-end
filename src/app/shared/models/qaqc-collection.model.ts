export interface SsAndFsResponses {
  id: number;          // ใส่ field จริงตามที่ส่งมา
  project_id: string;  // ถ้าเป็น snake_case ก็ระบุชื่อแบบนี้ใน TS ด้วย
  status: string;
}

export interface QaqcCollection {
  qc_collection: SsAndFsResponses[];
  qa_collection: SsAndFsResponses[];
}