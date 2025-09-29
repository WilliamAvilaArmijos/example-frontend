import { Component } from '@angular/core';
import { ReportService } from '../../services/report.service';
import { ClientService } from '../../../client/services/client.service';
import { Client } from '../../../client/models/client.model';
@Component({
  selector: 'app-report',
  templateUrl: './report.component.html'
})
export class ReportComponent {
  clienteId: number = 1;
  fechaInicio: string = '';
  fechaFin: string = '';
  errorMsg: string = ''; 
  loading: boolean = false; 

  clientes: Client[] = [];  

  constructor(private reportService: ReportService,
    private clientService: ClientService) {}

   ngOnInit(): void {
    this.clientService.getClients().subscribe({
      next: (data) => {
        this.clientes = data;
      },
      error: (err) => {
        console.error('Error al obtener clientes', err);
      }
    });
  }
  
  generarPDF() {
  this.errorMsg = '';
  this.loading = true;

  this.reportService.generarReportePDF(this.clienteId, this.fechaInicio, this.fechaFin).subscribe({
    next: (data: Blob) => {
      const blob = new Blob([data], { type: 'application/pdf' });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'reporte.pdf';
      link.click();
      window.URL.revokeObjectURL(url);
      this.loading = false;
    },
    error: (err) => {
      console.error('Error generando PDF:', err);
      this.errorMsg = 'No se pudo generar el PDF. Intente nuevamente.';
      this.loading = false;
    }
  });
}
}
