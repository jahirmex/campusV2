import { 
    FaUser,
    FaEdit,
    FaSave,
    FaTimes,
    FaPhone,
    FaCalendarAlt,
    FaVenusMars,
    FaMapMarkerAlt,
    FaHome,
    FaCity,
    FaMailBulk,
    FaGlobe,
    FaMapPin,
    FaEnvelope,
    FaBriefcase, 
  } from 'react-icons/fa';
import UserProfile from '@/app/types/UserProfile';

// Define las props del componente
interface GeneralInfoProps {
  isEditing: boolean;
  setIsEditing: (isEditing: boolean) => void;
  updateProfile: () => void;
  profile: UserProfile | null;
  editForm: UserProfile;
  setEditForm: (form: UserProfile) => void;
  validateExtraInfo?: () => void;
}

export default function GeneralInfo({ isEditing, setIsEditing, updateProfile, profile ,editForm, setEditForm }: GeneralInfoProps) {

  return (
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
                        {/* Información Personal */}
                        <div className="space-y-2">
                            <label className="flex items-center gap-2 text-sm font-semibold text-gray-700">
                            <FaUser style={{ color: '#667eea' }} />
                            Nombres
                            </label>
                            <input
                            type="text"
                            className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-300 text-sm sm:text-base"
                            value={editForm.nombres || ''}
                            onChange={(e) => setEditForm({...editForm, nombres: e.target.value})}
                            />
                        </div>
            
                        <div className="space-y-2">
                            <label className="flex items-center gap-2 text-sm font-semibold text-gray-700">
                            <FaUser style={{ color: '#764ba2' }} />
                            Apellido Paterno
                            </label>
                            <input
                            type="text"
                            className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-300 text-sm sm:text-base"
                            value={editForm.apellido_paterno || ''}
                            onChange={(e) => setEditForm({...editForm, apellido_paterno: e.target.value})}
                            />
                        </div>
            
                        <div className="space-y-2">
                            <label className="flex items-center gap-2 text-sm font-semibold text-gray-700">
                            <FaUser style={{ color: '#9b59b6' }} />
                            Apellido Materno
                            </label>
                            <input
                            type="text"
                            className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-300 text-sm sm:text-base"
                            value={editForm.apellido_materno || ''}
                            onChange={(e) => setEditForm({...editForm, apellido_materno: e.target.value})}
                            />
                        </div>
            
                        <div className="space-y-2">
                            <label className="flex items-center gap-2 text-sm font-semibold text-gray-700">
                            <FaPhone style={{ color: '#f093fb' }} />
                            Celular
                            </label>
                            <input
                            type="tel"
                            className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-300 text-sm sm:text-base"
                            value={editForm.celular || ''}
                            onChange={(e) => setEditForm({...editForm, celular: e.target.value})}
                            />
                        </div>
            
                        <div className="space-y-2">
                            <label className="flex items-center gap-2 text-sm font-semibold text-gray-700">
                            <FaCalendarAlt style={{ color: '#4facfe' }} />
                            Fecha de Nacimiento
                            </label>
                            <input
                            type="date"
                            className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-300 text-sm sm:text-base"
                            value={editForm.fecha_de_nacimiento || ''}
                            onChange={(e) => setEditForm({...editForm, fecha_de_nacimiento: e.target.value})}
                            />
                        </div>
            
                        <div className="space-y-2">
                            <label className="flex items-center gap-2 text-sm font-semibold text-gray-700">
                            <FaVenusMars style={{ color: '#e74c3c' }} />
                            Género
                            </label>
                            <select
                            className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-300 text-sm sm:text-base"
                            value={editForm.genero || 'Hombre'}
                            onChange={(e) => setEditForm({...editForm, genero: e.target.value as 'Hombre' | 'Mujer' | 'Otro'})}
                            >
                            <option value="hombre">Hombre</option>
                            <option value="mujer">Mujer</option>
                            <option value="otro">Otro</option>
                            </select>
                        </div>
                        </div>
            
                        {/* Dirección */}
                        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                        <div className="space-y-2">
                            <label className="flex items-center gap-2 text-sm font-semibold text-gray-700">
                            <FaMapMarkerAlt style={{ color: '#43e97b' }} />
                            Calle
                            </label>
                            <input
                            type="text"
                            className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-300 text-sm sm:text-base"
                            value={editForm.calle || ''}
                            onChange={(e) => setEditForm({...editForm, calle: e.target.value})}
                            placeholder="Ingresa tu calle y número"
                            />
                        </div>
            
                        <div className="space-y-2">
                            <label className="flex items-center gap-2 text-sm font-semibold text-gray-700">
                            <FaHome style={{ color: '#f39c12' }} />
                            Colonia
                            </label>
                            <input
                            type="text"
                            className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-300 text-sm sm:text-base"
                            value={editForm.colonia || ''}
                            onChange={(e) => setEditForm({...editForm, colonia: e.target.value})}
                            />
                        </div>
            
                        <div className="space-y-2">
                            <label className="flex items-center gap-2 text-sm font-semibold text-gray-700">
                            <FaCity style={{ color: '#3498db' }} />
                            Ciudad
                            </label>
                            <input
                            type="text"
                            className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-300 text-sm sm:text-base"
                            value={editForm.ciudad || ''}
                            onChange={(e) => setEditForm({...editForm, ciudad: e.target.value})}
                            />
                        </div>
            
                        <div className="space-y-2">
                            <label className="flex items-center gap-2 text-sm font-semibold text-gray-700">
                            <FaMailBulk style={{ color: '#16a085' }} />
                            Código Postal
                            </label>
                            <input
                            type="text"
                            className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-300 text-sm sm:text-base"
                            value={editForm.codigo_postal || ''}
                            onChange={(e) => setEditForm({...editForm, codigo_postal: e.target.value})}
                            />
                        </div>
            
                        <div className="space-y-2">
                            <label className="flex items-center gap-2 text-sm font-semibold text-gray-700">
                            <FaGlobe style={{ color: '#8e44ad' }} />
                            Estado
                            </label>
                            <input
                            type="text"
                            className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-300 text-sm sm:text-base"
                            value={editForm.estado || ''}
                            onChange={(e) => setEditForm({...editForm, estado: e.target.value})}
                            />
                        </div>
            
                        <div className="space-y-2">
                            <label className="flex items-center gap-2 text-sm font-semibold text-gray-700">
                            <FaMapPin style={{ color: '#e67e22' }} />
                            Municipio
                            </label>
                            <input
                            type="text"
                            className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-300 text-sm sm:text-base"
                            value={editForm.municipio || ''}
                            onChange={(e) => setEditForm({...editForm, municipio: e.target.value})}
                            />
                        </div>
                        </div>
            
                        {/* Información Adicional */}
                        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                        <div className="space-y-2">
                            <label className="flex items-center gap-2 text-sm font-semibold text-gray-700">
                            <FaEnvelope style={{ color: '#27ae60' }} />
                            Correo Secundario
                            </label>
                            <input
                            type="email"
                            className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-300 text-sm sm:text-base"
                            value={editForm.correo_secundario || ''}
                            onChange={(e) => setEditForm({...editForm, correo_secundario: e.target.value})}
                            />
                        </div>
            
                        <div className="space-y-2">
                            <label className="flex items-center gap-2 text-sm font-semibold text-gray-700">
                            <FaBriefcase style={{ color: '#2c3e50' }} />
                            Ocupación
                            </label>
                            <input
                            type="text"
                            className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-300 text-sm sm:text-base"
                            value={editForm.ocupacion || ''}
                            onChange={(e) => setEditForm({...editForm, ocupacion: e.target.value})}
                            />
                        </div>
                        </div>
                    </div>
                    ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                        <div className="bg-white rounded-2xl shadow-lg p-4 sm:p-6 hover:shadow-xl transition-all duration-300 border border-gray-100">
                        <div className="flex items-center gap-3 mb-3">
                            <div className="p-2 sm:p-3 rounded-xl flex-shrink-0" style={{ backgroundColor: '#667eea20' }}>
                            <FaUser style={{ color: '#667eea' }} size={16} className="sm:w-5 sm:h-5" />
                            </div>
                            <h3 className="font-semibold text-gray-700 text-sm sm:text-base min-w-0">Nombre Completo</h3>
                        </div>
                        <p className="text-gray-800 font-medium text-base sm:text-lg break-words">
                            {profile ? `${profile.nombres} ${profile.apellido_paterno} ${profile.apellido_materno}`.trim() : 'No especificado'}
                        </p>
                        </div>
            
                        <div className="bg-white rounded-2xl shadow-lg p-4 sm:p-6 hover:shadow-xl transition-all duration-300 border border-gray-100">
                        <div className="flex items-center gap-3 mb-3">
                            <div className="p-2 sm:p-3 rounded-xl flex-shrink-0" style={{ backgroundColor: '#43e97b20' }}>
                            <FaEnvelope style={{ color: '#43e97b' }} size={16} className="sm:w-5 sm:h-5" />
                            </div>
                            <h3 className="font-semibold text-gray-700 text-sm sm:text-base min-w-0">Correo Electrónico</h3>
                        </div>
                        <p className="text-gray-800 font-medium text-base sm:text-lg break-words">
                            {profile?.usuario || 'No especificado'}
                        </p>
                        </div>
            
                        <div className="bg-white rounded-2xl shadow-lg p-4 sm:p-6 hover:shadow-xl transition-all duration-300 border border-gray-100">
                        <div className="flex items-center gap-3 mb-3">
                            <div className="p-2 sm:p-3 rounded-xl flex-shrink-0" style={{ backgroundColor: '#f093fb20' }}>
                            <FaPhone style={{ color: '#f093fb' }} size={16} className="sm:w-5 sm:h-5" />
                            </div>
                            <h3 className="font-semibold text-gray-700 text-sm sm:text-base min-w-0">Celular</h3>
                        </div>
                        <p className="text-gray-800 font-medium text-base sm:text-lg break-words">
                            {profile?.celular || 'No especificado'}
                        </p>
                        </div>
            
                        <div className="bg-white rounded-2xl shadow-lg p-4 sm:p-6 hover:shadow-xl transition-all duration-300 border border-gray-100">
                        <div className="flex items-center gap-3 mb-3">
                            <div className="p-2 sm:p-3 rounded-xl flex-shrink-0" style={{ backgroundColor: '#4facfe20' }}>
                            <FaCalendarAlt style={{ color: '#4facfe' }} size={16} className="sm:w-5 sm:h-5" />
                            </div>
                            <h3 className="font-semibold text-gray-700 text-sm sm:text-base min-w-0">Fecha de Nacimiento</h3>
                        </div>
                        <p className="text-gray-800 font-medium text-base sm:text-lg break-words">
                            {profile?.fecha_de_nacimiento || 'No especificado'}
                        </p>
                        </div>
            
                        <div className="bg-white rounded-2xl shadow-lg p-4 sm:p-6 hover:shadow-xl transition-all duration-300 border border-gray-100">
                        <div className="flex items-center gap-3 mb-3">
                            <div className="p-2 sm:p-3 rounded-xl flex-shrink-0" style={{ backgroundColor: '#e74c3c20' }}>
                            <FaVenusMars style={{ color: '#e74c3c' }} size={16} className="sm:w-5 sm:h-5" />
                            </div>
                            <h3 className="font-semibold text-gray-700 text-sm sm:text-base min-w-0">Género</h3>
                        </div>
                        <p className="text-gray-800 font-medium text-base sm:text-lg break-words">
                            {profile?.genero ? profile.genero.charAt(0).toUpperCase() + profile.genero.slice(1) : 'No especificado'}
                        </p>
                        </div>
            
                        <div className="bg-white rounded-2xl shadow-lg p-4 sm:p-6 hover:shadow-xl transition-all duration-300 border border-gray-100 sm:col-span-2 lg:col-span-1">
                        <div className="flex items-center gap-3 mb-3">
                            <div className="p-2 sm:p-3 rounded-xl flex-shrink-0" style={{ backgroundColor: '#fa709a20' }}>
                            <FaMapMarkerAlt style={{ color: '#fa709a' }} size={16} className="sm:w-5 sm:h-5" />
                            </div>
                            <h3 className="font-semibold text-gray-700 text-sm sm:text-base min-w-0">Dirección</h3>
                        </div>
                        <p className="text-gray-800 font-medium text-base sm:text-lg break-words">
                            {profile ? 
                            [profile.calle, profile.colonia, profile.ciudad, profile.estado, profile.codigo_postal]
                                .filter(Boolean)
                                .join(', ') || 'No especificado'
                            : 'No especificado'
                            }
                        </p>
                        </div>
            
                        {profile?.correo_secundario && (
                        <div className="bg-white rounded-2xl shadow-lg p-4 sm:p-6 hover:shadow-xl transition-all duration-300 border border-gray-100">
                            <div className="flex items-center gap-3 mb-3">
                            <div className="p-2 sm:p-3 rounded-xl flex-shrink-0" style={{ backgroundColor: '#27ae6020' }}>
                                <FaEnvelope style={{ color: '#27ae60' }} size={16} className="sm:w-5 sm:h-5" />
                            </div>
                            <h3 className="font-semibold text-gray-700 text-sm sm:text-base min-w-0">Correo Secundario</h3>
                            </div>
                            <p className="text-gray-800 font-medium text-base sm:text-lg break-words">
                            {profile.correo_secundario}
                            </p>
                        </div>
                        )}
            
                        {profile?.ocupacion && (
                        <div className="bg-white rounded-2xl shadow-lg p-4 sm:p-6 hover:shadow-xl transition-all duration-300 border border-gray-100">
                            <div className="flex items-center gap-3 mb-3">
                            <div className="p-2 sm:p-3 rounded-xl flex-shrink-0" style={{ backgroundColor: '#2c3e5020' }}>
                                <FaBriefcase style={{ color: '#2c3e50' }} size={16} className="sm:w-5 sm:h-5" />
                            </div>
                            <h3 className="font-semibold text-gray-700 text-sm sm:text-base min-w-0">Ocupación</h3>
                            </div>
                            <p className="text-gray-800 font-medium text-base sm:text-lg break-words">
                            {profile.ocupacion}
                            </p>
                        </div>
                        )}
                    </div>
                    )        }
                      </div>
  );
}