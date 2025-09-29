import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class ReportService {

  private apiUrl  = 'http://localhost:8080/reportes';

  constructor(private http: HttpClient) {}

  generarReportePDF(clienteId: number, fechaInicio: string, fechaFin: string) {
    const params = new HttpParams()
      .set('clienteId', clienteId.toString())
      .set('fechaInicio', fechaInicio)
      .set('fechaFin', fechaFin)
      .set('format', 'pdf');

    return this.http.get(this.apiUrl, {
      params,
      responseType: 'blob' 
    });
  }
}
