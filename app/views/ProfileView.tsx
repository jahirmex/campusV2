'use client';

import { useState, useEffect } from 'react';
// import { useSession, signIn } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { 
  FaUser, FaEnvelope, FaPhone, FaMapMarkerAlt, FaCalendarAlt, FaUpload,
  FaFileAlt, FaIdCard, FaGraduationCap, FaEdit, FaSave, FaTimes,
  FaEye, FaDownload, FaTrash, FaCheckCircle, FaCloudUploadAlt, FaUserCircle
} from 'react-icons/fa';

// Types
interface UserProfile {
  id?: string;
  email: string;
  first_name: string;
  last_name: string;
  phone?: string;
  address?: string;
  birth_date?: string;
  created_at?: string;
  updated_at?: string;
}

interface UserDocument {
  id?: string;
  user_profile_id: string;
  document_type: 'curp' | 'ine_front' | 'ine_back' | 'degree' | 'cv' | 'other';
  file_name: string;
  file_url: string;
  file_size: number;
  uploaded_at?: string;
}

interface DirectusResponse<T> {
  data: T;
}

type ActiveSection = 'profile' | 'documents';

export default function UserProfile() {
  // const { data: session, status } = useSession();
  const router = useRouter();
  
  // States
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [documents, setDocuments] = useState<UserDocument[]>([]);
  const [isEditing, setIsEditing] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [uploadingFiles, setUploadingFiles] = useState<{[key: string]: boolean}>({});
  const [activeSection, setActiveSection] = useState<ActiveSection>('profile');
  const [editForm, setEditForm] = useState<UserProfile>({
    email: '',
    first_name: '',
    last_name: '',
    phone: '',
    address: '',
    birth_date: ''
  });

  // Directus config
  const DIRECTUS_URL = process.env.NEXT_PUBLIC_DIRECTUS_URL || 'http://localhost:8055';
  const DIRECTUS_TOKEN = process.env.NEXT_PUBLIC_DIRECTUS_TOKEN;

  const getHeaders = () => ({
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${DIRECTUS_TOKEN}`
  });

  // Load data on mount
  // useEffect(() => {
  //   if (status === 'loading') return;
  //   if (!session) {
  //     signIn('keycloak');
  //     return;
  //   }
  //   loadUserProfile();
  // }, [session, status]);

  // const loadUserProfile = async () => {
  //   if (!session?.user?.email) return;

  //   try {
  //     setIsLoading(true);
  //     const response = await fetch(
  //       `${DIRECTUS_URL}/items/user_profiles?filter[email][_eq]=${session.user.email}`,
  //       { headers: getHeaders() }
  //     );
      
  //     const data: DirectusResponse<UserProfile[]> = await response.json();
      
  //     if (data.data && data.data.length > 0) {
  //       const userProfile = data.data[0];
  //       setProfile(userProfile);
  //       setEditForm(userProfile);
  //       await loadUserDocuments(userProfile.id!);
  //     } else {
  //       await createUserProfile();
  //     }
  //   } catch (error) {
  //     console.error('Error loading user profile:', error);
  //   } finally {
  //     setIsLoading(false);
  //   }
  // };

  // const createUserProfile = async () => {
  //   if (!session?.user) return;

  //   try {
  //     const newProfile: UserProfile = {
  //       email: session.user.email!,
  //       first_name: session.user.name?.split(' ')[0] || '',
  //       last_name: session.user.name?.split(' ').slice(1).join(' ') || '',
  //       phone: '',
  //       address: '',
  //       birth_date: ''
  //     };

  //     const response = await fetch(`${DIRECTUS_URL}/items/user_profiles`, {
  //       method: 'POST',
  //       headers: getHeaders(),
  //       body: JSON.stringify(newProfile)
  //     });

  //     const data: DirectusResponse<UserProfile> = await response.json();
  //     setProfile(data.data);
  //     setEditForm(data.data);
  //   } catch (error) {
  //     console.error('Error creating user profile:', error);
  //   }
  // };

  const loadUserDocuments = async (profileId: string) => {
    try {
      const response = await fetch(
        `${DIRECTUS_URL}/items/user_documents?filter[user_profile_id][_eq]=${profileId}`,
        { headers: getHeaders() }
      );
      
      const data: DirectusResponse<UserDocument[]> = await response.json();
      setDocuments(data.data || []);
    } catch (error) {
      console.error('Error loading documents:', error);
    }
  };

  const updateProfile = async () => {
    if (!profile?.id) return;

    try {
      const response = await fetch(`${DIRECTUS_URL}/items/user_profiles/${profile.id}`, {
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

  const uploadFile = async (file: File, documentType: UserDocument['document_type']) => {
    if (!profile?.id) return;

    try {
      setUploadingFiles(prev => ({ ...prev, [documentType]: true }));

      const formData = new FormData();
      formData.append('file', file);

      const uploadResponse = await fetch(`${DIRECTUS_URL}/files`, {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${DIRECTUS_TOKEN}` },
        body: formData
      });

      const uploadData = await uploadResponse.json();
      
      const documentData: Omit<UserDocument, 'id'> = {
        user_profile_id: profile.id,
        document_type: documentType,
        file_name: file.name,
        file_url: `${DIRECTUS_URL}/assets/${uploadData.data.id}`,
        file_size: file.size
      };

      const docResponse = await fetch(`${DIRECTUS_URL}/items/user_documents`, {
        method: 'POST',
        headers: getHeaders(),
        body: JSON.stringify(documentData)
      });

      const docData: DirectusResponse<UserDocument> = await docResponse.json();
      setDocuments(prev => [...prev, docData.data]);
      
    } catch (error) {
      console.error('Error uploading file:', error);
    } finally {
      setUploadingFiles(prev => ({ ...prev, [documentType]: false }));
    }
  };

  const deleteDocument = async (documentId: string) => {
    try {
      await fetch(`${DIRECTUS_URL}/items/user_documents/${documentId}`, {
        method: 'DELETE',
        headers: getHeaders()
      });

      setDocuments(prev => prev.filter(doc => doc.id !== documentId));
    } catch (error) {
      console.error('Error deleting document:', error);
    }
  };

  // Document types
  const documentTypes = [
    { key: 'curp' as const, label: 'CURP', icon: FaIdCard, color: '#FF6B6B' },
    { key: 'ine_front' as const, label: 'INE (Frente)', icon: FaIdCard, color: '#4ECDC4' },
    { key: 'ine_back' as const, label: 'INE (Reverso)', icon: FaIdCard, color: '#45B7D1' },
    { key: 'degree' as const, label: 'Título Profesional', icon: FaGraduationCap, color: '#96CEB4' },
    { key: 'cv' as const, label: 'Currículum Vitae', icon: FaFileAlt, color: '#FFEAA7' }
  ];

  // if (status === 'loading' || isLoading) {
  //   return (
  //     <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-100 px-4">
  //       <div className="text-center max-w-sm mx-auto">
  //         <div className="w-16 h-16 mx-auto mb-4 relative">
  //           <div className="absolute inset-0 rounded-full border-4 border-purple-200"></div>
  //           <div className="absolute inset-0 rounded-full border-4 border-purple-500 border-t-transparent animate-spin"></div>
  //         </div>
  //         <h2 className="text-xl font-semibold text-gray-700 mb-2">Cargando tu perfil</h2>
  //         <p className="text-gray-500">Por favor espera un momento...</p>
  //       </div>
  //     </div>
  //   );
  // }

  // if (!session) return null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-100">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-40 border-b border-gray-200">
        <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-4 min-w-0 flex-1">
              <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center text-white font-bold text-lg sm:text-xl shadow-lg flex-shrink-0">Z
               {/* {session.user?.name?.charAt(0) || 'U'} */}
              </div>
              <div className="min-w-0 flex-1">
                <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent truncate">
                 Zunvil {/* {session.user?.name} */}
                </h1>
                <p className="text-gray-600 text-sm sm:text-base truncate">
                  {/* {session.user?.email} */}
                  algo@email.com
                  </p>
              </div>
            </div>
            
            {/* Progress Stats */}
            <div className="flex items-center gap-4 sm:gap-6 flex-shrink-0">
              <div className="text-center">
                <div className="text-lg sm:text-2xl font-bold text-purple-600">{documents.length}</div>
                <div className="text-xs sm:text-sm text-gray-600">Documentos</div>
              </div>
              <div className="text-center">
                <div className="text-lg sm:text-2xl font-bold text-blue-600">{profile ? '100%' : '0%'}</div>
                <div className="text-xs sm:text-sm text-gray-600">Completado</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="bg-white/60 backdrop-blur-sm border-b border-gray-200">
        <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex space-x-4 sm:space-x-8 overflow-x-auto">
            <button
              className={`py-4 px-2 border-b-2 font-medium text-sm transition-all duration-300 whitespace-nowrap ${
                activeSection === 'profile'
                  ? 'border-purple-500 text-purple-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
              onClick={() => setActiveSection('profile')}
            >
              <div className="flex items-center gap-2">
                <FaUser />
                Mi Perfil
              </div>
            </button>
            <button
              className={`py-4 px-2 border-b-2 font-medium text-sm transition-all duration-300 whitespace-nowrap ${
                activeSection === 'documents'
                  ? 'border-purple-500 text-purple-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
              onClick={() => setActiveSection('documents')}
            >
              <div className="flex items-center gap-2">
                <FaFileAlt />
                Mis Documentos
                <span className="ml-1 px-2 py-1 bg-purple-100 text-purple-800 rounded-full text-xs">
                  {documents.length}
                </span>
              </div>
            </button>
          </nav>
        </div>
      </div>

      {/* Main Content */}
      <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {activeSection === 'profile' && (
          <div className="space-y-6 sm:space-y-8">
            {/* Profile Header */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="min-w-0 flex-1">
                <h2 className="text-xl sm:text-2xl font-bold text-gray-800">Información Personal</h2>
                <p className="text-gray-600 mt-1 text-sm sm:text-base">Gestiona tu información de perfil</p>
              </div>
              {!isEditing ? (
                <button 
                  className="flex items-center gap-2 px-4 sm:px-6 py-2 sm:py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl hover:shadow-lg transition-all duration-300 hover:scale-105 text-sm sm:text-base flex-shrink-0"
                  onClick={() => setIsEditing(true)}
                >
                  <FaEdit /> Editar Perfil
                </button>
              ) : (
                <div className="flex gap-2 sm:gap-3 flex-shrink-0">
                  <button 
                    className="flex items-center gap-2 px-4 sm:px-6 py-2 sm:py-3 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-xl hover:shadow-lg transition-all duration-300 text-sm sm:text-base"
                    onClick={updateProfile}
                  >
                    <FaSave /> <span className="hidden sm:inline">Guardar</span>
                  </button>
                  <button 
                    className="flex items-center gap-2 px-4 sm:px-6 py-2 sm:py-3 bg-gray-500 text-white rounded-xl hover:bg-gray-600 transition-all duration-300 text-sm sm:text-base"
                    onClick={() => {
                      setIsEditing(false);
                      setEditForm(profile!);
                    }}
                  >
                    <FaTimes /> <span className="hidden sm:inline">Cancelar</span>
                  </button>
                </div>
              )}
            </div>

            {/* Profile Content */}
            {isEditing ? (
              <div className="bg-white rounded-2xl shadow-xl p-4 sm:p-6 lg:p-8 border border-gray-100">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                  {[
                    { key: 'first_name', label: 'Nombre', type: 'text', icon: FaUser, color: '#667eea' },
                    { key: 'last_name', label: 'Apellidos', type: 'text', icon: FaUser, color: '#764ba2' },
                    { key: 'phone', label: 'Teléfono', type: 'tel', icon: FaPhone, color: '#f093fb' },
                    { key: 'birth_date', label: 'Fecha de Nacimiento', type: 'date', icon: FaCalendarAlt, color: '#4facfe' }
                  ].map(({ key, label, type, icon: Icon, color }) => (
                    <div key={key} className="space-y-2">
                      <label className="flex items-center gap-2 text-sm font-semibold text-gray-700">
                        <Icon style={{ color }} />
                        {label}
                      </label>
                      <input
                        type={type}
                        className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-300 text-sm sm:text-base"
                        value={editForm[key as keyof UserProfile] || ''}
                        onChange={(e) => setEditForm({...editForm, [key]: e.target.value})}
                      />
                    </div>
                  ))}
                </div>
                <div className="mt-4 sm:mt-6 space-y-2">
                  <label className="flex items-center gap-2 text-sm font-semibold text-gray-700">
                    <FaMapMarkerAlt style={{ color: '#43e97b' }} />
                    Dirección
                  </label>
                  <textarea
                    className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-300 text-sm sm:text-base resize-none"
                    value={editForm.address || ''}
                    onChange={(e) => setEditForm({...editForm, address: e.target.value})}
                    rows={3}
                    placeholder="Ingresa tu dirección completa"
                  />
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                {[
                  { key: 'name', label: 'Nombre Completo', value: `${profile?.first_name} ${profile?.last_name}`, icon: FaUser, color: '#667eea' },
                  { key: 'email', label: 'Correo Electrónico', value: profile?.email, icon: FaEnvelope, color: '#43e97b' },
                  { key: 'phone', label: 'Teléfono', value: profile?.phone || 'No especificado', icon: FaPhone, color: '#f093fb' },
                  { key: 'birth_date', label: 'Fecha de Nacimiento', value: profile?.birth_date || 'No especificado', icon: FaCalendarAlt, color: '#4facfe' },
                  { key: 'address', label: 'Dirección', value: profile?.address || 'No especificado', icon: FaMapMarkerAlt, color: '#fa709a', span: 'sm:col-span-2 lg:col-span-1' }
                ].map(({ key, label, value, icon: Icon, color, span }) => (
                  <div key={key} className={`bg-white rounded-2xl shadow-lg p-4 sm:p-6 hover:shadow-xl transition-all duration-300 border border-gray-100 ${span || ''}`}>
                    <div className="flex items-center gap-3 mb-3">
                      <div className="p-2 sm:p-3 rounded-xl flex-shrink-0" style={{ backgroundColor: `${color}20` }}>
                        <Icon style={{ color }} size={16} className="sm:w-5 sm:h-5" />
                      </div>
                      <h3 className="font-semibold text-gray-700 text-sm sm:text-base min-w-0">{label}</h3>
                    </div>
                    <p className="text-gray-800 font-medium text-base sm:text-lg break-words">{value}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeSection === 'documents' && (
          <div className="space-y-6 sm:space-y-8">
            {/* Documents Header */}
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-gray-800">Gestión de Documentos</h2>
              <p className="text-gray-600 mt-1 text-sm sm:text-base">Sube y administra tus documentos importantes</p>
            </div>
            
            {/* Documents Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-6">
              {documentTypes.map(({ key, label, icon: Icon, color }) => {
                const existingDoc = documents.find(doc => doc.document_type === key);
                const isUploading = uploadingFiles[key];

                return (
                  <div key={key} className="bg-white rounded-2xl shadow-lg p-4 sm:p-6 border border-gray-100 hover:shadow-xl transition-all duration-300">
                    <div className="flex items-start justify-between mb-4 gap-2">
                      <div className="flex items-center gap-3 min-w-0 flex-1">
                        <div className="p-2 sm:p-3 rounded-xl flex-shrink-0" style={{ backgroundColor: `${color}20` }}>
                          <Icon style={{ color }} size={16} className="sm:w-5 sm:h-5" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <h3 className="font-bold text-gray-800 text-sm sm:text-base truncate">{label}</h3>
                          <p className="text-xs sm:text-sm text-gray-500">Documento requerido</p>
                        </div>
                      </div>
                      {existingDoc && (
                        <div className="flex items-center gap-1 sm:gap-2 px-2 sm:px-3 py-1 bg-green-100 text-green-800 rounded-full text-xs font-semibold flex-shrink-0">
                          <FaCheckCircle size={10} className="sm:w-3 sm:h-3" />
                          <span className="hidden sm:inline">Subido</span>
                          <span className="sm:hidden">✓</span>
                        </div>
                      )}
                    </div>

                    {existingDoc ? (
                      <div className="space-y-3 sm:space-y-4">
                        <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-3 sm:p-4 rounded-xl border border-green-200">
                          <div className="flex items-center gap-2 mb-2">
                            <FaFileAlt className="text-green-600 flex-shrink-0" size={12} />
                            <span className="text-xs sm:text-sm font-medium text-green-800 truncate">{existingDoc.file_name}</span>
                          </div>
                          <p className="text-xs text-green-600">
                            Archivo subido correctamente
                          </p>
                        </div>
                        <div className="flex gap-2">
                          <button 
                            className="flex-1 flex items-center justify-center gap-1 sm:gap-2 px-2 sm:px-3 py-2 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-lg hover:shadow-lg transition-all duration-300 text-xs sm:text-sm"
                            onClick={() => window.open(existingDoc.file_url, '_blank')}
                          >
                            <FaEye size={10} className="sm:w-3 sm:h-3" /> 
                            <span className="hidden sm:inline">Ver</span>
                          </button>
                          <button 
                            className="flex-1 flex items-center justify-center gap-1 sm:gap-2 px-2 sm:px-3 py-2 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-lg hover:shadow-lg transition-all duration-300 text-xs sm:text-sm"
                            onClick={() => window.open(existingDoc.file_url + '?download', '_blank')}
                          >
                            <FaDownload size={10} className="sm:w-3 sm:h-3" /> 
                            <span className="hidden sm:inline">Descargar</span>
                          </button>
                          <button 
                            className="px-2 sm:px-3 py-2 bg-gradient-to-r from-red-500 to-pink-500 text-white rounded-lg hover:shadow-lg transition-all duration-300 flex-shrink-0"
                            onClick={() => deleteDocument(existingDoc.id!)}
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
                              id={`file-${key}`}
                              accept=".pdf,.jpg,.jpeg,.png"
                              onChange={(e) => {
                                const file = e.target.files?.[0];
                                if (file) uploadFile(file, key);
                              }}
                              disabled={isUploading}
                            />
                            <label 
                              htmlFor={`file-${key}`}
                              className="inline-flex items-center gap-1 sm:gap-2 px-3 sm:px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg cursor-pointer hover:shadow-lg transition-all duration-300 text-xs sm:text-sm"
                            >
                              <FaUpload size={10} className="sm:w-3 sm:h-3" /> 
                              <span>Seleccionar archivo</span>
                            </label>
                          </div>
                        </div>
                        {isUploading && (
                          <div className="flex items-center justify-center gap-2 sm:gap-3 p-3 sm:p-4 bg-purple-50 rounded-xl">
                            <div className="animate-spin rounded-full h-3 w-3 sm:h-4 sm:w-4 border-2 border-purple-500 border-t-transparent"></div>
                            <span className="text-purple-700 font-medium text-xs sm:text-sm">Subiendo archivo...</span>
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