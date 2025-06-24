export interface Expediente {
    id?: number;
    status?: string;
    sort?: number | null;
    user_created?: string;
    date_created?: string;
    user_updated?: string | null;
    date_updated?: string | null;
    usuario_id: number;
    acta_de_nacimiento?: string | null;
    curp?: string | null;
    tipo_de_expediente?: string | null;
    curriculum_vitae?: string | null;
    comprobante_de_pertenencia_laboral?: string | null;
    comprobante_de_domicilio?: string | null;
    carta_compromiso?: string | null;
    identificacion_oficial: string[];
    cedula_profesional_federal: string[];
    cedula_profesional_estatal: string[];
    titulo_profesional_de_licenciatura: string[];
    titulo_profesional_de_otros_grados: string[];
  }