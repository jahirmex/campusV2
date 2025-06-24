export default interface UserProfile {
    id?: number;
    status?: string;
    sort?: number | null;
    user_created?: string;
    date_created?: string;
    user_updated?: string;
    date_updated?: string;
    usuario: string; // email field
    nombres: string;
    apellido_paterno: string;
    apellido_materno: string;
    genero?: 'Hombre' | 'Mujer' | 'Otro';
    fecha_de_nacimiento?: string;
    foto_de_perfil?: string;
    codigo_postal?: string;
    calle?: string;
    colonia?: string;
    ciudad?: string;
    celular?: string;
    correo_secundario?: string;
    edad?: number;
    pais?: string;
    estado?: string;
    municipio?: string;
    ocupacion?: string;
    institucion?: string;
    matricula?: string;
    numero_de_empleados?: number | null;
    sector?: string;
    subsector?: string;
    carrera?: string;
    como_te_enteraste?: string;
    temas_de_interes?: string[];
    terminos_y_condiciones?: boolean;
    confirmar_perfil?: boolean;
    situacion_academica?: string;
  }