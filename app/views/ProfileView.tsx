'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { useSession, signIn } from 'next-auth/react';
import Tabs from '../components/PerfilSection/NavigationTabs/Tabs';
import GeneralInfo from '../components/PerfilSection/GeneralInfo/GeneralInfo';
import ExtraInfo from '../components/PerfilSection/ExtraInfo/ExtraInfo';
// Updated Types based on the JSON structure
import  UserProfile  from '../types/UserProfile';
import { Expediente } from '../types/UserRecord';
import { DirectusResponse } from '../types/DirectusResponse';
import { ActiveSection } from '../types/ActiveSections';
import { documentFieldMapping , calcularPorcentajeLlenado} from '../types/DocumentTypes';
import { DIRECTUS_URL, DIRECTUS_TOKEN } from '../types/Environment';
import { 
  FaFileAlt, 
  FaDownload, 
  FaUpload,
  FaCheckCircle,
  FaEye,
  FaTrash,
  FaCloudUploadAlt
} from 'react-icons/fa';
export default function Profile() {
  const { data: session, status } = useSession();
  
  // States
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [expediente, setExpediente] = useState<Expediente | null>(null);
  const [numeroDocumentos, setNumeroDocumentos] = useState(0);
  const [uploadingFiles, setUploadingFiles] = useState<{[key: string]: boolean}>({});
  const [activeSection, setActiveSection] = useState<ActiveSection>('profile');
  const [editForm, setEditForm] = useState<UserProfile>({
    usuario: '',
    nombres: '',
    apellido_paterno: '',
    apellido_materno: '',
    genero: 'Hombre',
    fecha_de_nacimiento: '',
    codigo_postal: '',
    calle: '',
    colonia: '',
    ciudad: '',
    celular: '',
    correo_secundario: '',
    pais: 'México',
    estado: '',
    municipio: '',
    ocupacion: '',
    institucion: '',
    matricula: '',
    sector: '',
    subsector: '',
    carrera: '',
    como_te_enteraste: '',
    temas_de_interes: [],
    terminos_y_condiciones: false,
    confirmar_perfil: false,
    situacion_academica: ''
  });

  // Add ref for ExtraInfo
  type ExtraInfoType = { validateForm?: () => boolean };
  const extraInfoRef = useRef<ExtraInfoType>(null);


  const documentSections = [
    { key: 'acta_nacimiento', title: 'Acta de Nacimiento', isArray: false },
    { key: 'curp', title: 'CURP', isArray: false },
    { key: 'cv', title: 'Curriculum Vitae', isArray: false },
    { key: 'comprobante_laboral', title: 'Comprobante Laboral', isArray: false },
    { key: 'comprobante_domicilio', title: 'Comprobante de Domicilio', isArray: false },
    { key: 'carta_compromiso', title: 'Carta de Compromiso', isArray: false },
    { key: 'identificacion_oficial', title: 'Identificación Oficial', isArray: true },
    { key: 'cedula_federal', title: 'Cédula Federal', isArray: true },
    { key: 'cedula_estatal', title: 'Cédula Estatal', isArray: true },
    { key: 'titulo_licenciatura', title: 'Título de Licenciatura', isArray: true },
    { key: 'titulo_otros', title: 'Título de Otros Grados', isArray: true },
  ];
  const getHeaders = () => ({
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${DIRECTUS_TOKEN}`
  });


  // Move loadUserExpediente above useCallback hooks to avoid 'used before declaration' error
  const loadUserExpediente = async (
    userId: string, // Cambié a string para consistencia
    setExpediente: (expediente: Expediente) => void
  ) => {
    try {
      const response = await fetch(
        `${DIRECTUS_URL}/items/Expediente?filter[usuario_id][_eq]=${userId}`,
        { headers: getHeaders() }
      );

      if (!response.ok) {
        throw new Error('Error al cargar el expediente');
      }

      const data: DirectusResponse<Expediente[]> = await response.json();

      if (data.data && data.data.length > 0) {
        setExpediente(data.data[0]);
      } else {
        // Crear un expediente vacío si no existe
        const newExpediente: Omit<Expediente, 'id'> = {
          usuario_id: parseInt(userId), // Convertir a número aquí
          acta_de_nacimiento: null,
          curp: null,
          tipo_de_expediente: null,
          curriculum_vitae: null,
          comprobante_de_pertenencia_laboral: null,
          comprobante_de_domicilio: null,
          carta_compromiso: null,
          // Estos campos deben ser arrays vacíos, no null
          identificacion_oficial: [],
          cedula_profesional_federal: [],
          cedula_profesional_estatal: [],
          titulo_profesional_de_licenciatura: [],
          titulo_profesional_de_otros_grados: []
        };

        const createResponse = await fetch(`${DIRECTUS_URL}/items/Expediente`, {
          method: 'POST',
          headers: getHeaders(),
          body: JSON.stringify(newExpediente)
        });

        if (!createResponse.ok) {
          throw new Error('Error al crear el expediente');
        }

        const createData: DirectusResponse<Expediente> = await createResponse.json();
        setExpediente(createData.data);
      }
    } catch (error) {
      console.error('Error loading expediente:', error);
      // Mostrar mensaje de error más amigable
      alert('Error al cargar el expediente. Por favor, intenta de nuevo.');
    }
  };

  const createUserProfile = useCallback(async () => {
    if (!session?.user) return;

    // Paso 1: Crear perfil con matrícula temporal
    const fecha = new Date();
    const año = fecha.getFullYear() % 100;
    const mes = fecha.getMonth() + 1;
    // Matrícula temporal
    const matriculaTemporal = 'TEMP';

    try {
      const newProfile: Partial<UserProfile> = {
        usuario: session.user.email!,
        nombres: session.user.name?.split(' ')[0] || '',
        apellido_paterno: session.user.name?.split(' ')[1] || '',
        apellido_materno: session.user.name?.split(' ').slice(2).join(' ') || '',
        genero: 'Hombre',
        pais: 'México',
        terminos_y_condiciones: false,
        confirmar_perfil: false,
        matricula: matriculaTemporal // matrícula temporal
      };

      // Paso 2: Crear el perfil en Directus
      const response = await fetch(`${DIRECTUS_URL}/items/perfil_de_usuario`, {
        method: 'POST',
        headers: getHeaders(),
        body: JSON.stringify(newProfile)
      });

      const data: DirectusResponse<UserProfile> = await response.json();
      const createdProfile = data.data;
      setProfile(createdProfile);
      setEditForm(createdProfile);

      // Paso 3: Generar matrícula definitiva usando solo el id (6 dígitos)
      if (createdProfile && createdProfile.id) {
        const idStr = createdProfile.id.toString().padStart(6, '0').slice(-6);
        // Matrícula: año + mes + id (6 dígitos)
        const matriculaFinal = `${año.toString().padStart(2, '0')}${mes.toString().padStart(2, '0')}${idStr}`;

        // Paso 4: Actualizar el perfil con la matrícula definitiva
        await fetch(`${DIRECTUS_URL}/items/perfil_de_usuario/${createdProfile.id}` , {
          method: 'PATCH',
          headers: getHeaders(),
          body: JSON.stringify({ matricula: matriculaFinal })
        });

        // Actualizar el estado local con la matrícula definitiva
        setProfile((prev) => prev ? { ...prev, matricula: matriculaFinal } : prev);
        setEditForm((prev) => prev ? { ...prev, matricula: matriculaFinal } : prev);
      }
    } catch (error) {
      console.error('Error creating user profile:', error);
    }
  }, [session]);

  const loadUserProfile = useCallback(async () => {
    if (!session?.user?.email) return;

    try {
      setIsLoading(true);
      const response = await fetch(
        `${DIRECTUS_URL}/items/perfil_de_usuario?filter[usuario][_eq]=${session.user.email}`,
        { headers: getHeaders() }
      );
      
      const data: DirectusResponse<UserProfile[]> = await response.json();
      console.log(data)
      if (data.data && data.data.length > 0) {
        const userProfile = data.data[0];
        setProfile(userProfile);
        setEditForm(userProfile);
        await loadUserExpediente(userProfile.id!.toString(),setExpediente);
      } else {
        await createUserProfile();
      }
    } catch (error) {
      console.error('Error loading user profile:', error);
    } finally {
      setIsLoading(false);
    }
  }, [session, createUserProfile, loadUserExpediente]);

  // Load data on mount
  useEffect(() => {
    if (status === 'loading') return;
    if (!session) {
      signIn('keycloak');
      return;
    }
    loadUserProfile();
  }, [session, status, loadUserProfile]);

  useEffect(() => {
    if (expediente) {
      setNumeroDocumentos(contarDocumentosCargados(expediente));
    }
  }, [expediente]);

  const updateProfile = async () => {
      if (!profile?.id) return;
      
      try {
          const response = await fetch(`${DIRECTUS_URL}/items/perfil_de_usuario/${profile.id}`, {
              method: 'PATCH',
              headers: getHeaders(),
              body: JSON.stringify(editForm)
            });
            
            const data: DirectusResponse<UserProfile> = await response.json();
            setProfile(data.data);
            setIsEditing(false);
        } catch (error) {
            console.error('Error updating profile:', error);
        }
    };
    
   
  // Document types
  


  const contarDocumentosCargados = (expediente: Expediente | null): number => {
    if (!expediente) return 0;
    
    let count = 0;
    Object.entries(documentFieldMapping).forEach(([, mapping]) => {
        const fieldValue = expediente[mapping.field as keyof Expediente];
        
        if (mapping.isArray) {
            const array = fieldValue as [];
            count += array.length;
        } else {
            if (fieldValue) count++;
        }
    });
    
    return count;
};
const [uploading, setUploading] = useState<{[key: string]: boolean}>({});



// Función corregida para subir archivos
const handleUploadFile = async (file: File, documentKey: string, side?: 'front' | 'back') => {
  if (!expediente?.id) {
    alert('No se encontró el expediente del usuario');
    return;
  }
  
  const uploadKey = side ? `${documentKey}-${side}` : documentKey;
  
  try {
    setUploading(prev => ({ ...prev, [uploadKey]: true }));
    setUploadingFiles(prev => ({ ...prev, [documentKey]: true }));
    
    // Subir archivo a Directus
    const formData = new FormData();
    formData.append('file', file);
    
    const uploadResponse = await fetch(`${DIRECTUS_URL}/files`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${DIRECTUS_TOKEN}`,
      },
      body: formData
    });
    
    if (!uploadResponse.ok) {
      const errorText = await uploadResponse.text();
      throw new Error(`Error uploading file: ${errorText}`);
    }
    
    const uploadData = await uploadResponse.json();
    console.log('Upload response:', uploadData);
    
    const fileId = uploadData.data.id;
    
    // Actualizar expediente con el nuevo archivo
    const mapping = documentFieldMapping[documentKey as keyof typeof documentFieldMapping];
    if (!mapping) {
      throw new Error(`No se encontró mapeo para el documento: ${documentKey}`);
    }
    
    const updateData: Record<string, unknown> = {};
    
    if (mapping.isArray) {
      const currentFiles = getFiles(documentKey);
      let newArray: Array<{ directus_files_id: string | number }> = [];
      
      if (side === 'front') {
        // Para el frente, crear el objeto correcto para Directus
        newArray = [
          { directus_files_id: fileId }, // Frente
          ...(currentFiles.back ? [{ directus_files_id: currentFiles.back }] : []) // Mantener reverso si existe
        ];
      } else if (side === 'back') {
        // Para el reverso, crear el objeto correcto para Directus
        newArray = [
          ...(currentFiles.front ? [{ directus_files_id: currentFiles.front }] : []), // Mantener frente si existe
          { directus_files_id: fileId } // Reverso
        ];
      } else {
        // Si no se especifica side para un array, agregar al final
        const currentArray = expediente[mapping.field as keyof Expediente] as Array<string | number> || [];
        newArray = [
          ...currentArray.map(item => ({ directus_files_id: item })),
          { directus_files_id: fileId }
        ];
      }
      
      updateData[mapping.field] = newArray;
    } else {
      // Para campos simples, solo el ID del archivo
      updateData[mapping.field] = fileId;
    }
    
    
    const updateResponse = await fetch(`${DIRECTUS_URL}/items/Expediente/${expediente.id}`, {
      method: 'PATCH',
      headers: getHeaders(),
      body: JSON.stringify(updateData)
    });
    
    if (!updateResponse.ok) {
      const errorText = await updateResponse.text();
      console.error('Update error response:', errorText);
      throw new Error(`Error updating expediente: ${errorText}`);
    }
    
    // Recargar expediente
    if (profile?.id) {
      await loadUserExpediente(profile.id.toString(), setExpediente);
    }
    
  } catch (error) {
    console.error('Error uploading file:', error);
    alert(`Error al subir el archivo: ${error instanceof Error ? error.message : 'Error desconocido'}`);
  } finally {
    setUploading(prev => ({ ...prev, [uploadKey]: false }));
    setUploadingFiles(prev => ({ ...prev, [documentKey]: false }));
  }
};


// Función corregida para eliminar documentos
const handleDeleteDocument = async (documentKey: string, side?: 'front' | 'back') => {
  if (!expediente?.id) {
    alert('No se encontró el expediente del usuario');
    return;
  }
  
  if (!isEditing) {
    alert('Debes activar el modo de edición para eliminar documentos');
    return;
  }
  
  try {
    const mapping = documentFieldMapping[documentKey as keyof typeof documentFieldMapping];
    if (!mapping) {
      throw new Error(`No se encontró mapeo para el documento: ${documentKey}`);
    }
    
    const updateData: Record<string, unknown> = {};
    
    if (mapping.isArray) {
      const currentFiles = getFiles(documentKey);
      let newArray: Array<{ directus_files_id: string | number }> = [];
      
      if (side === 'front') {
        // Eliminar frente, mantener reverso
        if (currentFiles.back) {
          newArray = [{ directus_files_id: currentFiles.back }];
        }
      } else if (side === 'back') {
        // Eliminar reverso, mantener frente
        if (currentFiles.front) {
          newArray = [{ directus_files_id: currentFiles.front }];
        }
      } else {
        // Eliminar todo el array
        newArray = [];
      }
      
      updateData[mapping.field] = newArray;
    } else {
      updateData[mapping.field] = null;
    }
    
    const updateResponse = await fetch(`${DIRECTUS_URL}/items/Expediente/${expediente.id}`, {
      method: 'PATCH',
      headers: getHeaders(),
      body: JSON.stringify(updateData)
    });
    
    if (!updateResponse.ok) {
      const errorText = await updateResponse.text();
      throw new Error(`Error deleting document: ${errorText}`);
    }
    
    // Recargar expediente
    if (profile?.id) {
      await loadUserExpediente(profile.id.toString(), setExpediente);
    }
    
  } catch (error) {
    console.error('Error deleting document:', error);
    alert(`Error al eliminar el documento: ${error instanceof Error ? error.message : 'Error desconocido'}`);
  }
};

// Función corregida para obtener archivos según el tipo
const getFiles = (documentKey: string) => {
  if (!expediente) return { single: null, front: null, back: null };
  
  const mapping = documentFieldMapping[documentKey as keyof typeof documentFieldMapping];
  if (!mapping) return { single: null, front: null, back: null };
  
  const fieldValue = expediente[mapping.field as keyof Expediente];
  
  if (mapping.isArray) {
    const array = fieldValue as Array<{ directus_files_id?: string | number; id?: string | number }> || [];
    
    // Extraer los IDs de archivo de la estructura de objetos de Directus
    const extractFileId = (item: unknown) => {
      if (typeof item === 'string' || typeof item === 'number') {
        return item; // ID directo
      }
      if (item && typeof item === 'object') {
        // Puede ser { directus_files_id: 'id' } o { id: 'id' }
        return (item as { directus_files_id?: string | number; id?: string | number }).directus_files_id || (item as { directus_files_id?: string | number; id?: string | number }).id || null;
      }
      return null;
    };
    
    return {
      single: null,
      front: array[0] ? extractFileId(array[0]) : null,
      back: array[1] ? extractFileId(array[1]) : null
    };
  } else {
    // Para campos simples, el valor puede ser directamente el ID
    const extractFileId = (item: unknown) => {
      if (typeof item === 'string' || typeof item === 'number') {
        return item;
      }
      if (item && typeof item === 'object') {
        return (item as { directus_files_id?: string | number; id?: string | number }).directus_files_id || (item as { directus_files_id?: string | number; id?: string | number }).id || null;
      }
      return null;
    };
    
    return {
      single: extractFileId(fieldValue),
      front: null,
      back: null
    };
  }
};

// Función corregida para verificar si tiene documentos
const checkHasDocuments = (documentKey: string) => {
  if (!expediente) return false;
  
  const mapping = documentFieldMapping[documentKey as keyof typeof documentFieldMapping];
  if (!mapping) return false;
  
  const fieldValue = expediente[mapping.field as keyof Expediente];
  
  if (mapping.isArray) {
    const array = fieldValue as (string | number)[] || []; // Permitir tanto string como number
    return array.length > 0;
  } else {
    return !!fieldValue;
  }
};

// Función corregida para obtener URL del archivo
const getFileUrl = (fileId: string | number) => {
  return `${DIRECTUS_URL}/assets/${fileId}`;
};

function obtenerPorcentaje(json: Record<string, unknown> | null): string {
  return calcularPorcentajeLlenado(json ?? {}).detalle.porcentajeTexto;
}

  if (status === 'loading' || isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-100 px-4">
        <div className="text-center max-w-sm mx-auto">
          <div className="w-16 h-16 mx-auto mb-4 relative">
            <div className="absolute inset-0 rounded-full border-4 border-purple-200"></div>
            <div className="absolute inset-0 rounded-full border-4 border-purple-500 border-t-transparent animate-spin"></div>
          </div>
          <h2 className="text-xl font-semibold text-gray-700 mb-2">Cargando tu perfil</h2>
          <p className="text-gray-500">Por favor espera un momento...</p>
        </div>
      </div>
    );
  }

  if (!session) return null;

  const getFullName = () => {
    if (profile) {
      return `${profile.nombres} ${profile.apellido_paterno} ${profile.apellido_materno}`.trim();
    }
    return session.user?.name || 'Usuario';
  };

  
  return (
    // <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-100">
    <div className="min-h-screen">
      {/* UserProfile Header - positioned below main header */}
      <div className="bg-white/80 backdrop-blur-md shadow-sm sticky top-[0px] z-40 border-b border-gray-200">
        <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-4 min-w-0 flex-1">
              <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center text-white font-bold text-lg sm:text-xl shadow-lg flex-shrink-0">
                {getFullName().charAt(0) || 'U'}
              </div>
              <div className="min-w-0 flex-1">
                <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent truncate">
                  {getFullName()}
                </h1>
                <p className="text-gray-600 text-sm sm:text-base truncate">{profile?.usuario || session.user?.email}</p>
              </div>
            </div>
            
            {/* Progress Stats */}
            <div className="flex items-center gap-4 sm:gap-6 flex-shrink-0">
              <div className="text-center">
                <div className="text-lg sm:text-2xl font-bold text-purple-600">{numeroDocumentos}</div>
                <div className="text-xs sm:text-sm text-gray-600">Documentos</div>
              </div>
              <div className="text-center">
                <div className="text-lg sm:text-2xl font-bold text-blue-600">{obtenerPorcentaje(profile as unknown as Record<string, unknown>)}</div>
                <div className="text-xs sm:text-sm text-gray-600">Completado</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Tabs - Fixed sticky positioning for all screen sizes */}
      <div className="bg-white/60 backdrop-blur-sm border-b border-gray-200 sticky top-[0px] z-30">
        <Tabs 
            activeSection={activeSection}
            setActiveSection={setActiveSection}
            numeroDocumentos={numeroDocumentos}
        />
      </div>

      {/* Main Content - Adjusted padding to account for sticky headers */}
      <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 mt-2">
        {/* Sección de Informacion Personal*/}
        {activeSection === 'profile' && 
            <GeneralInfo 
                profile={profile} 
                isEditing={isEditing} 
                setIsEditing={setIsEditing} 
                editForm={editForm} 
                setEditForm={setEditForm} 
                updateProfile={updateProfile}
                validateExtraInfo={() => (extraInfoRef.current && typeof extraInfoRef.current.validateForm === 'function') ? extraInfoRef.current.validateForm() : true}
                />
        }
        {/* Sección de Información Adicional */}
        {activeSection === 'profile' && (
            <ExtraInfo 
                profile={profile} 
                isEditing={isEditing} 
                editForm={editForm} 
                setEditForm={setEditForm} 
                />

        )}

        {/* Documents Section */}

        {activeSection === 'documents' && (
            <div className="space-y-6">
              {/* Header de la sección */}
              <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h2 className="text-2xl font-bold text-gray-800">Mis Documentos</h2>
                    <p className="text-gray-600">Gestiona y organiza todos tus documentos</p>
                  </div>
                  <div className="text-right">
                    <div className="text-3xl font-bold text-purple-600">{numeroDocumentos}</div>
                    <div className="text-sm text-gray-600">documentos subidos</div>
                  </div>
                </div>
                
                {!isEditing && (
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <p className="text-blue-800 text-sm">
                      <strong>Modo solo lectura:</strong> Para subir, eliminar o modificar documentos, activa el modo de edición en tu perfil.
                    </p>
                  </div>
                )}
              </div>

              {/* Grid de documentos */}
              <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-6">
                {documentSections.map((section) => {
                  const files = getFiles(section.key);
                  const hasAnyFiles = checkHasDocuments(section.key);
                  const isUploading = uploading[section.key] || uploadingFiles[section.key];

                  return (
                    <div key={section.key} className="bg-white rounded-2xl shadow-lg p-4 sm:p-6 border border-gray-100 hover:shadow-xl transition-all duration-300">
                      <div className="flex items-start justify-between mb-4 gap-2">
                        <div className="flex items-center gap-3 min-w-0 flex-1">
                          <div className="p-2 sm:p-3 rounded-xl flex-shrink-0 bg-purple-100">
                            <FaFileAlt className="text-purple-600" size={16} />
                          </div>
                          <div className="min-w-0 flex-1">
                            <h3 className="font-bold text-gray-800 text-sm sm:text-base truncate">{section.title}</h3>
                            <p className="text-xs sm:text-sm text-gray-500">
                              {section.isArray ? 'Documento con dos caras' : 'Documento requerido'}
                            </p>
                          </div>
                        </div>
                        {hasAnyFiles ? (
                          <div className="flex items-center gap-1 sm:gap-2 px-2 sm:px-3 py-1 bg-green-100 text-green-800 rounded-full text-xs font-semibold flex-shrink-0">
                            <FaCheckCircle size={10} className="sm:w-3 sm:h-3" />
                            <span className="hidden sm:inline">
                              {section.isArray 
                                ? `${(files.front ? 1 : 0) + (files.back ? 1 : 0)}/2`
                                : 'Subido'
                              }
                            </span>
                            <span className="sm:hidden">✓</span>
                          </div>
                        ) : null}
                      </div>

                      {section.isArray ? (
                        // Para documentos con frente y reverso
                        <div className="space-y-4">
                          {/* Frente */}
                          <div className="border border-gray-200 rounded-lg p-3">
                            <div className="flex items-center gap-2 mb-3">
                              <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                              <h4 className="font-semibold text-gray-700 text-sm">Frente</h4>
                            </div>
                            
                            {files.front ? (
                              <div className="space-y-3">
                                <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-3 rounded-xl border border-green-200">
                                  <div className="flex items-center gap-2 mb-2">
                                    <FaFileAlt className="text-green-600 flex-shrink-0" size={12} />
                                    <span className="text-xs sm:text-sm font-medium text-green-800">Frente subido</span>
                                  </div>
                                  <p className="text-xs text-green-600">Archivo subido correctamente</p>
                                </div>
                                <div className="flex gap-2">
                                  <button 
                                    className="flex-1 flex items-center justify-center gap-1 px-2 py-1 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-lg hover:shadow-lg transition-all duration-300 text-xs"
                                    onClick={() => window.open(getFileUrl(files.front!), '_blank')}
                                  >
                                    <FaEye size={10} /> Ver
                                  </button>
                                  <button 
                                    className="flex-1 flex items-center justify-center gap-1 px-2 py-1 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-lg hover:shadow-lg transition-all duration-300 text-xs"
                                    onClick={() => window.open(`${getFileUrl(files.front!)}?download`, '_blank')}
                                  >
                                    <FaDownload size={10} /> Descargar
                                  </button>
                                  <button 
                                    className="px-2 py-1 bg-gradient-to-r from-red-500 to-pink-500 text-white rounded-lg hover:shadow-lg transition-all duration-300"
                                    onClick={() => handleDeleteDocument(section.key, 'front')}
                                    disabled={!isEditing}
                                  >
                                    <FaTrash size={10} />
                                  </button>
                                </div>
                              </div>
                            ) : (
                              <div className="space-y-2">
                                <div className="border-2 border-dashed border-gray-300 rounded-lg p-3 hover:border-purple-400 transition-all duration-300">
                                  <div className="text-center">
                                    <FaCloudUploadAlt className="mx-auto text-gray-400 mb-1" size={16} />
                                    <p className="text-xs text-gray-600 mb-2">Sube el frente</p>
                                    <input
                                      type="file"
                                      className="hidden"
                                      id={`file-${section.key}-front`}
                                      accept=".pdf,.jpg,.jpeg,.png"
                                      onChange={(e) => {
                                        const file = e.target.files?.[0];
                                        if (file) handleUploadFile(file, section.key, 'front');
                                      }}
                                      disabled={isUploading || !isEditing}
                                    />
                                    <label 
                                      htmlFor={`file-${section.key}-front`}
                                      className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg text-xs transition-all duration-300 ${
                                        isEditing && !isUploading
                                          ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white cursor-pointer hover:shadow-lg' 
                                          : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                                      }`}
                                    >
                                      <FaUpload size={8} /> Seleccionar
                                    </label>
                                  </div>
                                </div>
                                {uploading[`${section.key}-front`] && (
                                  <div className="flex items-center justify-center gap-2 p-2 bg-purple-50 rounded-lg">
                                    <div className="animate-spin rounded-full h-3 w-3 border-2 border-purple-500 border-t-transparent"></div>
                                    <span className="text-purple-700 font-medium text-xs">Subiendo frente...</span>
                                  </div>
                                )}
                              </div>
                            )}
                          </div>

                          {/* Reverso */}
                          <div className="border border-gray-200 rounded-lg p-3">
                            <div className="flex items-center gap-2 mb-3">
                              <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                              <h4 className="font-semibold text-gray-700 text-sm">Reverso</h4>
                            </div>
                            
                            {files.back ? (
                              <div className="space-y-3">
                                <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-3 rounded-xl border border-green-200">
                                  <div className="flex items-center gap-2 mb-2">
                                    <FaFileAlt className="text-green-600 flex-shrink-0" size={12} />
                                    <span className="text-xs sm:text-sm font-medium text-green-800">Reverso subido</span>
                                  </div>
                                  <p className="text-xs text-green-600">Archivo subido correctamente</p>
                                </div>
                                <div className="flex gap-2">
                                  <button 
                                    className="flex-1 flex items-center justify-center gap-1 px-2 py-1 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-lg hover:shadow-lg transition-all duration-300 text-xs"
                                    onClick={() => window.open(getFileUrl(files.back!), '_blank')}
                                  >
                                    <FaEye size={10} /> Ver
                                  </button>
                                  <button 
                                    className="flex-1 flex items-center justify-center gap-1 px-2 py-1 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-lg hover:shadow-lg transition-all duration-300 text-xs"
                                    onClick={() => window.open(`${getFileUrl(files.back!)}?download`, '_blank')}
                                  >
                                    <FaDownload size={10} /> Descargar
                                  </button>
                                  <button 
                                    className="px-2 py-1 bg-gradient-to-r from-red-500 to-pink-500 text-white rounded-lg hover:shadow-lg transition-all duration-300"
                                    onClick={() => handleDeleteDocument(section.key, 'back')}
                                    disabled={!isEditing}
                                  >
                                    <FaTrash size={10} />
                                  </button>
                                </div>
                              </div>
                            ) : (
                              <div className="space-y-2">
                                <div className="border-2 border-dashed border-gray-300 rounded-lg p-3 hover:border-purple-400 transition-all duration-300">
                                  <div className="text-center">
                                    <FaCloudUploadAlt className="mx-auto text-gray-400 mb-1" size={16} />
                                    <p className="text-xs text-gray-600 mb-2">Sube el reverso</p>
                                    <input
                                      type="file"
                                      className="hidden"
                                      id={`file-${section.key}-back`}
                                      accept=".pdf,.jpg,.jpeg,.png"
                                      onChange={(e) => {
                                        const file = e.target.files?.[0];
                                        if (file) handleUploadFile(file, section.key, 'back');
                                      }}
                                      disabled={isUploading || !isEditing}
                                    />
                                    <label 
                                      htmlFor={`file-${section.key}-back`}
                                      className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg text-xs transition-all duration-300 ${
                                        isEditing && !isUploading
                                          ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white cursor-pointer hover:shadow-lg' 
                                          : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                                      }`}
                                    >
                                      <FaUpload size={8} /> Seleccionar
                                    </label>
                                  </div>
                                </div>
                                {uploading[`${section.key}-back`] && (
                                  <div className="flex items-center justify-center gap-2 p-2 bg-purple-50 rounded-lg">
                                    <div className="animate-spin rounded-full h-3 w-3 border-2 border-purple-500 border-t-transparent"></div>
                                    <span className="text-purple-700 font-medium text-xs">Subiendo reverso...</span>
                                  </div>
                                )}
                              </div>
                            )}
                          </div>
                        </div>
                      ) : (
                        // Para documentos simples
                        <div className="space-y-3 sm:space-y-4">
                          {files.single ? (
                            <div className="space-y-3 sm:space-y-4">
                              <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-3 sm:p-4 rounded-xl border border-green-200">
                                <div className="flex items-center gap-2 mb-2">
                                  <FaFileAlt className="text-green-600 flex-shrink-0" size={12} />
                                  <span className="text-xs sm:text-sm font-medium text-green-800 truncate">{section.title} subido</span>
                                </div>
                                <p className="text-xs text-green-600">Archivo subido correctamente</p>
                              </div>
                              <div className="flex gap-2">
                                <button 
                                  className="flex-1 flex items-center justify-center gap-1 sm:gap-2 px-2 sm:px-3 py-2 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-lg hover:shadow-lg transition-all duration-300 text-xs sm:text-sm"
                                  onClick={() => window.open(getFileUrl(files.single!), '_blank')}
                                >
                                  <FaEye size={10} className="sm:w-3 sm:h-3" /> 
                                  <span className="hidden sm:inline">Ver</span>
                                </button>
                                <button 
                                  className="flex-1 flex items-center justify-center gap-1 sm:gap-2 px-2 sm:px-3 py-2 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-lg hover:shadow-lg transition-all duration-300 text-xs sm:text-sm"
                                  onClick={() => window.open(`${getFileUrl(files.single!)}?download`, '_blank')}
                                >
                                  <FaDownload size={10} className="sm:w-3 sm:h-3" /> 
                                  <span className="hidden sm:inline">Descargar</span>
                                </button>
                                <button 
                                  className="px-2 sm:px-3 py-2 bg-gradient-to-r from-red-500 to-pink-500 text-white rounded-lg hover:shadow-lg transition-all duration-300 flex-shrink-0"
                                  onClick={() => handleDeleteDocument(section.key)}
                                  disabled={!isEditing}
                                >
                                  <FaTrash size={10} className="sm:w-3 sm:h-3" />
                                </button>
                              </div>
                            </div>
                          ) : (
                            <div className="space-y-3 sm:space-y-4">
                              <div className="border-2 border-dashed border-gray-300 rounded-xl p-4 sm:p-6 hover:border-purple-400 transition-all duration-300">
                                <div className="text-center">
                                  <FaCloudUploadAlt className="mx-auto text-gray-400 mb-2" size={20} />
                                  <p className="text-xs sm:text-sm text-gray-600 mb-3">Arrastra tu archivo aquí o</p>
                                  <input
                                    type="file"
                                    className="hidden"
                                    id={`file-${section.key}`}
                                    accept=".pdf,.jpg,.jpeg,.png"
                                    onChange={(e) => {
                                      const file = e.target.files?.[0];
                                      if (file) handleUploadFile(file, section.key);
                                    }}
                                    disabled={isUploading || !isEditing}
                                  />
                                  <label 
                                    htmlFor={`file-${section.key}`}
                                    className={`inline-flex items-center gap-1 sm:gap-2 px-3 sm:px-4 py-2 rounded-lg text-xs sm:text-sm transition-all duration-300 ${
                                      isEditing && !isUploading
                                        ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white cursor-pointer hover:shadow-lg' 
                                        : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                                    }`}
                                  >
                                    <FaUpload size={10} className="sm:w-3 sm:h-3" /> 
                                    <span>Seleccionar archivo</span>
                                  </label>
                                </div>
                              </div>
                              {uploading[section.key] && (
                                <div className="flex items-center justify-center gap-2 sm:gap-3 p-3 sm:p-4 bg-purple-50 rounded-xl">
                                  <div className="animate-spin rounded-full h-3 w-3 sm:h-4 sm:w-4 border-2 border-purple-500 border-t-transparent"></div>
                                  <span className="text-purple-700 font-medium text-xs sm:text-sm">Subiendo archivo...</span>
                                </div>
                              )}
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
    </div>
    );
}