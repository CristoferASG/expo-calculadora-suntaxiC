export interface Task {
  id?: string;           // El ID lo pone Firebase automáticamente
  titulo: string;        // 1. Campo de TEXTO
  descripcion: string;   // 2. Campo de TEXTO largo
  completada: boolean;   // 3. Campo BOOLEANO (checkbox)
  fecha: Date;           // 4. Campo FECHA
  prioridad: number;     // 5. Campo NUMÉRICO (del 1 al 5)
}