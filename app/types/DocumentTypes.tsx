type DocumentType = 
  | 'acta_nacimiento'
  | 'curp' 
  | 'cv'
  | 'comprobante_laboral'
  | 'comprobante_domicilio'
  | 'carta_compromiso'
  | 'identificacion_oficial'
  | 'cedula_federal'
  | 'cedula_estatal'
  | 'titulo_licenciatura'
  | 'titulo_otros';

const documentFieldMapping: Record<DocumentType, { field: string; isArray: boolean; maxFiles?: number }> = {
  'acta_nacimiento': { field: 'acta_de_nacimiento', isArray: false },
  'curp': { field: 'curp', isArray: false },
  'cv': { field: 'curriculum_vitae', isArray: false },
  'comprobante_laboral': { field: 'comprobante_de_pertenencia_laboral', isArray: false },
  'comprobante_domicilio': { field: 'comprobante_de_domicilio', isArray: false },
  'carta_compromiso': { field: 'carta_compromiso', isArray: false },
  'identificacion_oficial': { field: 'identificacion_oficial', isArray: true },
  'cedula_federal': { field: 'cedula_profesional_federal', isArray: true },
  'cedula_estatal': { field: 'cedula_profesional_estatal', isArray: true },
  'titulo_licenciatura': { field: 'titulo_profesional_de_licenciatura', isArray: true },
  'titulo_otros': { field: 'titulo_profesional_de_otros_grados', isArray: true },
};

function calcularPorcentajeLlenado(json: Record<string, unknown>) {
  // Campos que ya vienen con valores por defecto (no cuentan como vacíos)
  const camposConDefecto = ['genero', 'pais'];
  
  // Campos booleanos que se consideran llenos cuando son true
  const camposBooleanos = ['terminos_y_condiciones', 'confirmar_perfil'];
  
  // Arrays que se consideran llenos cuando tienen al menos un elemento
  const camposArray = ['temas_de_interes'];
  
  // Obtener todas las claves del objeto
  const todasLasClaves = Object.keys(json);
  const totalCampos = todasLasClaves.length;
  
  let camposLlenos = 0;
  
  // Evaluar cada campo
  todasLasClaves.forEach(clave => {
    const valor = json[clave];
    
    if (camposConDefecto.includes(clave)) {
      // Los campos con valor por defecto siempre cuentan como llenos
      camposLlenos++;
    } else if (camposBooleanos.includes(clave)) {
      // Los campos booleanos cuentan como llenos si son true
      if (valor === true) {
        camposLlenos++;
      }
    } else if (camposArray.includes(clave)) {
      // Los arrays cuentan como llenos si tienen al menos un elemento
      if (Array.isArray(valor) && valor.length > 0) {
        camposLlenos++;
      }
    } else {
      // Para campos de texto: no vacío, no null, no undefined
      if (valor && valor.toString().trim() !== '') {
        camposLlenos++;
      }
    }
  });
  
  // Calcular porcentaje
  const porcentaje = Math.round((camposLlenos / totalCampos) * 100);
  
  return {
    porcentaje: porcentaje,
    camposLlenos: camposLlenos,
    totalCampos: totalCampos,
    detalle: {
      camposVacios: totalCampos - camposLlenos,
      porcentajeTexto: `${porcentaje}%`
    }
  };
}

export { documentFieldMapping, calcularPorcentajeLlenado };
export type { DocumentType };