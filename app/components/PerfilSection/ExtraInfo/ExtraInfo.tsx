import { 
    FaTimes,
    FaGraduationCap,
    FaUniversity,
    FaIdCard,
    FaIndustry,
    FaCogs,
    FaBookOpen,
    FaUserGraduate,
    FaSearch,
    FaTags,
    FaCheck,
    FaFileContract,
  } from 'react-icons/fa';
import UserProfile from '@/app/types/UserProfile';

// Define las props del componente
interface ExtraInfoProps {
  isEditing: boolean;
  profile: UserProfile | null;
  editForm: UserProfile;
  setEditForm: (form: UserProfile) => void;
  ref?: React.Ref<HTMLElement>;
}

export default function ExtraInfo({ isEditing, profile ,editForm, setEditForm }: ExtraInfoProps) {

  return (
    
            <>
                {isEditing ? (
                <div className="bg-white rounded-2xl shadow-xl p-4 sm:p-6 lg:p-8 border border-gray-100 mt-6">
                    <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-6 flex items-center gap-3">
                    <FaGraduationCap style={{ color: '#667eea' }} />
                    Información Adicional
                    </h2>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                    {/* Información Académica */}
                    <div className="space-y-2">
                        <label className="flex items-center gap-2 text-sm font-semibold text-gray-700">
                        <FaUniversity style={{ color: '#667eea' }} />
                        Institución
                        </label>
                        <input
                        type="text"
                        className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-300 text-sm sm:text-base"
                        value={editForm.institucion || ''}
                        onChange={(e) => setEditForm({...editForm, institucion: e.target.value})}
                        placeholder="Nombre de tu institución"
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="flex items-center gap-2 text-sm font-semibold text-gray-700">
                        <FaIdCard style={{ color: '#764ba2' }} />
                        Matrícula
                        </label>
                        <input
                        type="text"
                        className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-300 text-sm sm:text-base"
                        value={editForm.matricula || ''}
                        onChange={(e) => setEditForm({...editForm, matricula: e.target.value})}
                        placeholder="Tu número de matrícula"
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="flex items-center gap-2 text-sm font-semibold text-gray-700">
                        <FaIndustry style={{ color: '#9b59b6' }} />
                        Sector
                        </label>
                        <input
                        type="text"
                        className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-300 text-sm sm:text-base"
                        value={editForm.sector || ''}
                        onChange={(e) => setEditForm({...editForm, sector: e.target.value})}
                        placeholder="Sector de trabajo/estudio"
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="flex items-center gap-2 text-sm font-semibold text-gray-700">
                        <FaCogs style={{ color: '#f093fb' }} />
                        Subsector
                        </label>
                        <input
                        type="text"
                        className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-300 text-sm sm:text-base"
                        value={editForm.subsector || ''}
                        onChange={(e) => setEditForm({...editForm, subsector: e.target.value})}
                        placeholder="Subsector específico"
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="flex items-center gap-2 text-sm font-semibold text-gray-700">
                        <FaBookOpen style={{ color: '#4facfe' }} />
                        Carrera
                        </label>
                        <input
                        type="text"
                        className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-300 text-sm sm:text-base"
                        value={editForm.carrera || ''}
                        onChange={(e) => setEditForm({...editForm, carrera: e.target.value})}
                        placeholder="Tu carrera o especialidad"
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="flex items-center gap-2 text-sm font-semibold text-gray-700">
                        <FaUserGraduate style={{ color: '#e74c3c' }} />
                        Situación Académica
                        </label>
                        <select
                        className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-300 text-sm sm:text-base"
                        value={editForm.situacion_academica || ''}
                        onChange={(e) => setEditForm({...editForm, situacion_academica: e.target.value})}
                        >
                        <option value="">Selecciona tu situación</option>
                        <option value="estudiante">Estudiante</option>
                        <option value="egresado">Egresado</option>
                        <option value="pasante">Pasante</option>
                        <option value="titulado">Titulado</option>
                        <option value="postgrado">Estudiante de Postgrado</option>
                        <option value="profesor">Profesor/Docente</option>
                        </select>
                    </div>
                    </div>

                    {/* Cómo te enteraste */}
                    <div className="mt-6 space-y-2">
                    <label className="flex items-center gap-2 text-sm font-semibold text-gray-700">
                        <FaSearch style={{ color: '#43e97b' }} />
                        ¿Cómo te enteraste de nosotros?
                    </label>
                    <select
                        className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-300 text-sm sm:text-base"
                        value={editForm.como_te_enteraste || ''}
                        onChange={(e) => setEditForm({...editForm, como_te_enteraste: e.target.value})}
                    >
                        <option value="">Selecciona una opción</option>
                        <option value="redes_sociales">Redes Sociales</option>
                        <option value="recomendacion">Recomendación de amigo/conocido</option>
                        <option value="busqueda_google">Búsqueda en Google</option>
                        <option value="institucion_educativa">Mi institución educativa</option>
                        <option value="evento">Evento o conferencia</option>
                        <option value="publicidad_online">Publicidad online</option>
                        <option value="medios_tradicionales">Medios tradicionales (TV, radio, prensa)</option>
                        <option value="otro">Otro</option>
                    </select>
                    </div>

                    {/* Temas de Interés */}
                    <div className="mt-6 space-y-2">
                    <label className="flex items-center gap-2 text-sm font-semibold text-gray-700">
                        <FaTags style={{ color: '#f39c12' }} />
                        Temas de Interés
                    </label>
                    <div className="space-y-3">
                        <div className="flex flex-wrap gap-2">
                        {editForm.temas_de_interes?.map((tema, index) => (
                            <span
                            key={index}
                            className="inline-flex items-center gap-2 px-3 py-1 bg-purple-100 text-purple-800 rounded-full text-sm font-medium"
                            >
                            {tema}
                            <button
                                type="button"
                                onClick={() => {
                                const newTemas = (editForm.temas_de_interes ?? []).filter((_, i) => i !== index);
                                setEditForm({...editForm, temas_de_interes: newTemas});
                                }}
                                className="hover:bg-purple-200 rounded-full p-1"
                            >
                                <FaTimes size={12} />
                            </button>
                            </span>
                        ))}
                        </div>
                        <div className="flex gap-2">
                        <input
                            type="text"
                            className="flex-1 px-3 sm:px-4 py-2 sm:py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-300 text-sm sm:text-base"
                            placeholder="Escribe un tema de interés y presiona Enter"
                            onKeyDown={(e) => {
                            if (e.key === 'Enter') {
                                e.preventDefault();
                                const input = e.target as HTMLInputElement;
                                const value = input.value.trim();
                                if (value && !editForm.temas_de_interes?.includes(value)) {
                                setEditForm({
                                    ...editForm, 
                                    temas_de_interes: [...(editForm.temas_de_interes || []), value]
                                });
                                input.value = '';
                                }
                            }
                            }}
                        />
                        </div>
                        <div className="flex flex-wrap gap-2">
                        {['Tecnología', 'Ciencias', 'Arte', 'Deportes', 'Música', 'Literatura', 'Historia', 'Filosofía', 'Medicina', 'Ingeniería'].map((tema) => (
                            <button
                            key={tema}
                            type="button"
                            onClick={() => {
                                if (!editForm.temas_de_interes?.includes(tema)) {
                                setEditForm({
                                    ...editForm, 
                                    temas_de_interes: [...(editForm.temas_de_interes || []), tema]
                                });
                                }
                            }}
                            className="px-3 py-1 bg-gray-100 hover:bg-purple-100 text-gray-700 hover:text-purple-700 rounded-full text-sm transition-colors duration-200"
                            >
                            + {tema}
                            </button>
                        ))}
                        </div>
                    </div>
                    </div>

                    {/* Checkboxes Obligatorios */}
                    <div className="mt-8 space-y-4 border-t border-gray-200 pt-6">
                        <h3 className="text-lg font-semibold text-gray-800 mb-4">Confirmación</h3>
                        
                        {/* Términos y Condiciones */}
                        <div className="flex items-start gap-3 p-4 bg-gray-50 rounded-xl">
                            <div className="flex items-center">
                                <input
                                    type="checkbox"
                                    id="terminos"
                                    checked={editForm.terminos_y_condiciones || false}
                                    onChange={(e) => setEditForm({...editForm, terminos_y_condiciones: e.target.checked})}
                                    className="w-5 h-5 text-purple-600 bg-white border-2 border-gray-300 rounded focus:ring-purple-500 focus:ring-2"
                                    required
                                />
                            </div>
                            <div className="flex-1">
                                <label 
                                    htmlFor="terminos" 
                                    className="flex items-center gap-2 text-sm font-semibold text-gray-700 cursor-pointer"
                                >
                                    <FaFileContract style={{ color: '#667eea' }} />
                                    Acepto los términos y condiciones *
                                </label>
                                <p className="text-xs text-gray-600 mt-1">
                                    He leído y acepto los términos y condiciones de uso de la plataforma.
                                </p>
                            </div>
                        </div>

                        {/* Confirmar Datos del Perfil */}
                        <div className="flex items-start gap-3 p-4 bg-gray-50 rounded-xl">
                            <div className="flex items-center">
                                <input
                                    type="checkbox"
                                    id="confirmar_datos"
                                    checked={editForm.confirmar_perfil || false}
                                    onChange={(e) => setEditForm({...editForm, confirmar_perfil: e.target.checked})}
                                    className="w-5 h-5 text-purple-600 bg-white border-2 border-gray-300 rounded focus:ring-purple-500 focus:ring-2"
                                    required
                                />
                            </div>
                            <div className="flex-1">
                                <label 
                                    htmlFor="confirmar_datos" 
                                    className="flex items-center gap-2 text-sm font-semibold text-gray-700 cursor-pointer"
                                >
                                    <FaCheck style={{ color: '#43e97b' }} />
                                    Confirmo que los datos del perfil son correctos *
                                </label>
                                <p className="text-xs text-gray-600 mt-1">
                                    Confirmo que toda la información proporcionada es veraz y está actualizada.
                                </p>
                            </div>
                        </div>

                        {/* Mensaje de campos obligatorios */}
                        <div className="text-xs text-gray-500 italic">
                            * Campos obligatorios para guardar los cambios
                        </div>
                    </div>
                </div>
                ) : (
                <div className="mt-6">
                    <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-6 flex items-center gap-3">
                    <FaGraduationCap style={{ color: '#667eea' }} />
                    Información Adicional
                    </h2>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                    {profile && profile.institucion && (
                        <div className="bg-white rounded-2xl shadow-lg p-4 sm:p-6 hover:shadow-xl transition-all duration-300 border border-gray-100">
                        <div className="flex items-center gap-3 mb-3">
                            <div className="p-2 sm:p-3 rounded-xl flex-shrink-0" style={{ backgroundColor: '#667eea20' }}>
                            <FaUniversity style={{ color: '#667eea' }} size={16} className="sm:w-5 sm:h-5" />
                            </div>
                            <h3 className="font-semibold text-gray-700 text-sm sm:text-base min-w-0">Institución</h3>
                        </div>
                        <p className="text-gray-800 font-medium text-base sm:text-lg break-words">
                            {profile.institucion}
                        </p>
                        </div>
                    )}

                    {profile && profile.matricula && (
                        <div className="bg-white rounded-2xl shadow-lg p-4 sm:p-6 hover:shadow-xl transition-all duration-300 border border-gray-100">
                        <div className="flex items-center gap-3 mb-3">
                            <div className="p-2 sm:p-3 rounded-xl flex-shrink-0" style={{ backgroundColor: '#764ba220' }}>
                            <FaIdCard style={{ color: '#764ba2' }} size={16} className="sm:w-5 sm:h-5" />
                            </div>
                            <h3 className="font-semibold text-gray-700 text-sm sm:text-base min-w-0">Matrícula</h3>
                        </div>
                        <p className="text-gray-800 font-medium text-base sm:text-lg break-words">
                            {profile.matricula}
                        </p>
                        </div>
                    )}

                    {profile && profile.sector && (
                        <div className="bg-white rounded-2xl shadow-lg p-4 sm:p-6 hover:shadow-xl transition-all duration-300 border border-gray-100">
                        <div className="flex items-center gap-3 mb-3">
                            <div className="p-2 sm:p-3 rounded-xl flex-shrink-0" style={{ backgroundColor: '#9b59b620' }}>
                            <FaIndustry style={{ color: '#9b59b6' }} size={16} className="sm:w-5 sm:h-5" />
                            </div>
                            <h3 className="font-semibold text-gray-700 text-sm sm:text-base min-w-0">Sector</h3>
                        </div>
                        <p className="text-gray-800 font-medium text-base sm:text-lg break-words">
                            {profile.sector}
                        </p>
                        </div>
                    )}

                    {profile && profile.subsector && (
                        <div className="bg-white rounded-2xl shadow-lg p-4 sm:p-6 hover:shadow-xl transition-all duration-300 border border-gray-100">
                        <div className="flex items-center gap-3 mb-3">
                            <div className="p-2 sm:p-3 rounded-xl flex-shrink-0" style={{ backgroundColor: '#f093fb20' }}>
                            <FaCogs style={{ color: '#f093fb' }} size={16} className="sm:w-5 sm:h-5" />
                            </div>
                            <h3 className="font-semibold text-gray-700 text-sm sm:text-base min-w-0">Subsector</h3>
                        </div>
                        <p className="text-gray-800 font-medium text-base sm:text-lg break-words">
                            {profile.subsector}
                        </p>
                        </div>
                    )}

                    {profile && profile.carrera && (
                        <div className="bg-white rounded-2xl shadow-lg p-4 sm:p-6 hover:shadow-xl transition-all duration-300 border border-gray-100">
                        <div className="flex items-center gap-3 mb-3">
                            <div className="p-2 sm:p-3 rounded-xl flex-shrink-0" style={{ backgroundColor: '#4facfe20' }}>
                            <FaBookOpen style={{ color: '#4facfe' }} size={16} className="sm:w-5 sm:h-5" />
                            </div>
                            <h3 className="font-semibold text-gray-700 text-sm sm:text-base min-w-0">Carrera</h3>
                        </div>
                        <p className="text-gray-800 font-medium text-base sm:text-lg break-words">
                            {profile.carrera}
                        </p>
                        </div>
                    )}

                    {profile && profile.situacion_academica && (
                        <div className="bg-white rounded-2xl shadow-lg p-4 sm:p-6 hover:shadow-xl transition-all duration-300 border border-gray-100">
                        <div className="flex items-center gap-3 mb-3">
                            <div className="p-2 sm:p-3 rounded-xl flex-shrink-0" style={{ backgroundColor: '#e74c3c20' }}>
                            <FaUserGraduate style={{ color: '#e74c3c' }} size={16} className="sm:w-5 sm:h-5" />
                            </div>
                            <h3 className="font-semibold text-gray-700 text-sm sm:text-base min-w-0">Situación Académica</h3>
                        </div>
                        <p className="text-gray-800 font-medium text-base sm:text-lg break-words">
                            {profile.situacion_academica.charAt(0).toUpperCase() + profile.situacion_academica.slice(1)}
                        </p>
                        </div>
                    )}

                    {profile && profile.como_te_enteraste && (
                        <div className="bg-white rounded-2xl shadow-lg p-4 sm:p-6 hover:shadow-xl transition-all duration-300 border border-gray-100">
                        <div className="flex items-center gap-3 mb-3">
                            <div className="p-2 sm:p-3 rounded-xl flex-shrink-0" style={{ backgroundColor: '#43e97b20' }}>
                            <FaSearch style={{ color: '#43e97b' }} size={16} className="sm:w-5 sm:h-5" />
                            </div>
                            <h3 className="font-semibold text-gray-700 text-sm sm:text-base min-w-0">¿Cómo nos conociste?</h3>
                        </div>
                        <p className="text-gray-800 font-medium text-base sm:text-lg break-words">
                            {profile.como_te_enteraste.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}
                        </p>
                        </div>
                    )}

                    {profile && profile.temas_de_interes && profile.temas_de_interes.length > 0 && (
                        <div className="bg-white rounded-2xl shadow-lg p-4 sm:p-6 hover:shadow-xl transition-all duration-300 border border-gray-100 sm:col-span-2 lg:col-span-3">
                        <div className="flex items-center gap-3 mb-3">
                            <div className="p-2 sm:p-3 rounded-xl flex-shrink-0" style={{ backgroundColor: '#f39c1220' }}>
                            <FaTags style={{ color: '#f39c12' }} size={16} className="sm:w-5 sm:h-5" />
                            </div>
                            <h3 className="font-semibold text-gray-700 text-sm sm:text-base min-w-0">Temas de Interés</h3>
                        </div>
                        <div className="flex flex-wrap gap-2">
                            {profile.temas_de_interes.map((tema, index) => (
                            <span
                                key={index}
                                className="inline-flex items-center px-3 py-1 bg-purple-100 text-purple-800 rounded-full text-sm font-medium"
                            >
                                {tema}
                            </span>
                            ))}
                        </div>
                        </div>
                    )}
                    </div>
                </div>
                )}
            </>



  )

}