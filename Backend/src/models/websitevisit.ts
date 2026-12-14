export interface Int_WebsiteVisit {
  visit_id?: number; // auto-increment, so not given on create
  visit_date: string; // YYYY-MM-DD, India time
  visits: number;
}
