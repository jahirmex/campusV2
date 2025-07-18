
import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { MessageSquare, X, ArrowLeftCircle, Loader } from 'lucide-react';
import { createDirectus, rest, readItems, staticToken } from '@directus/sdk';

// Tipos para los mensajes y estructura
type BotMessage = {
  from: 'bot';
  text: string;
  type?: 'buttons';
  category?: string;
  buttons?: string[];
};
type UserMessage = {
  from: 'user';
  text: string;
};
type Message = BotMessage | UserMessage;

type ChatbotContent = {
  [title: string]: {
    text: string;
    buttons?: string[];
  };
};

interface DirectusMessage {
  id: string;
  Titulo: string;
  Texto_Mensaje: string;
  Mensajes?: string[];
  parent_message_id?: string | null;
}

function ChatBot() {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [typing, setTyping] = useState<boolean>(false);
  const [contentStructure, setContentStructure] = useState<ChatbotContent>({});
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [mainMenuKey, setMainMenuKey] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  // txtVolver y setVolver eliminados porque no se usan

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(scrollToBottom, [messages]);

  useEffect(() => {
    const fetchChatbotData = async () => {
      try {
        setLoading(true);
        setError(null);
        const API_URL = process.env.NEXT_PUBLIC_ADMINPLAI_URL;
        const API_TOKEN = process.env.NEXT_PUBLIC_ADMINPLAI_TOKEN;

        if (!API_URL || !API_TOKEN) {
          setError('Faltan variables de entorno para el chatbot.');
          setLoading(false);
          return;
        }

        const directus = createDirectus(API_URL).with(rest()).with(staticToken(API_TOKEN));
        const response = await directus.request(readItems('Mensajes_Chatbot'));
        // response puede ser un array o un objeto con data
        let data: DirectusMessage[];
        if (Array.isArray(response)) {
          data = response as DirectusMessage[];
        } else if (typeof response === 'object' && response !== null && 'data' in response) {
          data = (response as { data: unknown }).data as DirectusMessage[];
        } else {
          data = [];
        }

        const messageMap: Record<string, DirectusMessage & { children: string[] }> = {};
        data.forEach((item: DirectusMessage) => {
          messageMap[item.id] = {
            ...item,
            children: item.Mensajes || []
          };
        });

        const processedStructure: ChatbotContent = {};
        Object.values(messageMap).forEach((item) => {
          const buttons = item.children.map((childId: string) => messageMap[childId]?.Titulo).filter(Boolean) as string[];
          processedStructure[item.Titulo] = {
            text: item.Texto_Mensaje,
            buttons: buttons.length > 0 ? buttons : undefined
          };
        });

        const rootItem = data.find((item) => item.parent_message_id === null);
        const rootTitle = rootItem?.Titulo || "Principal";

        setContentStructure(processedStructure);
        setMainMenuKey(rootTitle);

        const initialMessages: Message[] = [
          { from: 'bot', text: '¡Hola! Soy el asistente virtual de PLAi. ¿En qué puedo ayudarte hoy?' }
        ];

        if (processedStructure[rootTitle]?.buttons) {
          initialMessages.push({
            from: 'bot',
            text: '',
            type: 'buttons',
            category: rootTitle,
            buttons: processedStructure[rootTitle].buttons
          });
        }

        setMessages(initialMessages);
      } catch (err) {
        console.error('Error al cargar datos del chatbot:', err);
        setError('Error al conectar con el servidor. Por favor intenta más tarde.');
      } finally {
        setLoading(false);
      }
    };

    fetchChatbotData();
  }, []);

  const handleButtonClick = (buttonText: string) => {
    setMessages((prev) => [...prev, { from: 'user', text: buttonText }]);
    setTyping(true);

    setTimeout(() => {
      const content = contentStructure[buttonText];

      if (!content || !content.text) {
        setTyping(false);
        return;
      }

      const newMessages: Message[] = [];
      // Eliminado setVolver
      newMessages.push({ from: 'bot', text: content.text });

      if (content.buttons && content.buttons.length > 0) {
        newMessages.push({
          from: 'bot',
          text: '',
          type: 'buttons',
          category: buttonText,
          buttons: content.buttons
        });
      }

      setMessages((prev) => [...prev, ...newMessages]);
      setTyping(false);
    }, 800);
  };

  const resetToMainMenu = () => {
    if (!mainMenuKey || !contentStructure[mainMenuKey]) return;

    setMessages([
      { from: 'bot', text: '¿En qué más puedo ayudarte?' },
      {
        from: 'bot',
        text: '',
        type: 'buttons',
        category: mainMenuKey,
        buttons: contentStructure[mainMenuKey].buttons || []
      }
    ]);
    // Eliminado setVolver
  };

  const toggleChat = () => {
    setIsOpen(!isOpen);
    if (!isOpen && !loading && mainMenuKey && contentStructure[mainMenuKey]) {
      setMessages([
        { from: 'bot', text: '¡Hola! Soy el asistente virtual de PLAi. ¿En qué puedo ayudarte hoy?' },
        {
          from: 'bot',
          text: '',
          type: 'buttons',
          category: mainMenuKey,
          buttons: contentStructure[mainMenuKey].buttons || []
        }
      ]);
    }
  };

  const renderButtons = (buttons: string[], category: string) => (
    <div className="flex flex-wrap gap-2 mt-2">
      {buttons.map((btnText, index) => (
        typeof btnText === 'string' && (
          <button
            key={`${category}-${index}`}
            onClick={() => handleButtonClick(btnText)}
            className="bg-blue-500 text-white px-3 py-1 rounded text-sm hover:bg-blue-600 transition whitespace-nowrap"
          >
            {btnText}
          </button>
        )
      ))}
    </div>
  );

  return (
    <>
      <button
        onClick={toggleChat}
        className={`fixed bottom-6 right-6 w-16 h-16 rounded-full bg-blue-600 text-white shadow-lg flex items-center justify-center transition-all duration-300 hover:bg-blue-700 ${isOpen ? 'hidden' : 'flex'}`}
      >
        <MessageSquare size={28} />
      </button>

      <div
        className={`fixed bottom-6 right-6 w-80 bg-white rounded-lg shadow-lg flex flex-col transition-all duration-300 ${isOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'}`}
        style={{ maxHeight: '500px' }}
      >
        <div className="bg-blue-600 text-white p-3 rounded-t-lg flex items-center justify-between">
          <div className="flex items-center">
            {/* <Bot className="mr-2" /> */}
            <Image src="/images/LogoPlaiMin.png" className="mr-2 object-contain" width={28} height={28} alt="Logo PLAi" />
            <h2 className="font-bold">Asistente Virtual</h2>
          </div>
          <div className="flex space-x-2">
            <button
              onClick={resetToMainMenu}
              className="p-1 rounded-full hover:bg-blue-500 transition"
              title="Volver al menú principal"
              disabled={loading}
            >
              <ArrowLeftCircle size={24} />
            </button>
            <button
              onClick={toggleChat}
              className="p-1 rounded-full hover:bg-blue-500 transition"
              title="Cerrar chat"
            >
              <X size={20} />
            </button>
          </div>
        </div>

        <div className="flex-1 p-4 overflow-y-auto" style={{ height: '400px' }}>
          {loading ? (
            <div className="flex items-center justify-center h-full">
              <div className="flex flex-col items-center">
                <Loader className="animate-spin mb-2" size={24} />
                <p className="text-sm text-gray-600">Cargando...</p>
              </div>
            </div>
          ) : error ? (
            <div className="bg-yellow-100 border border-yellow-400 text-yellow-700 px-3 py-2 rounded mb-3 text-sm">
              {error}
            </div>
          ) : null}

          {!loading && messages.map((msg, i) => {
            if (msg.from === 'bot' && msg.type === 'buttons') {
              return (
                <div key={i} className="mb-3 flex justify-start">
                  <div className="w-full">
                    {renderButtons(msg.buttons || [], msg.category || '')}
                  </div>
                </div>
              );
            } else {
              return (
                <div key={i} className={`mb-3 flex ${msg.from === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`px-3 py-2 rounded max-w-[80%] text-sm ${msg.from === 'user' ? 'bg-blue-500 text-white rounded-br-none' : 'bg-gray-200 text-gray-800 rounded-bl-none'}`}>
                    {msg.text.split('\n').map((paragraph, j) => (
                      <p key={j} className={j > 0 ? 'mt-2' : ''}>{paragraph}</p>
                    ))}
                  </div>
                </div>
              );
            }
          })}

          {typing && (
            <div className="flex justify-start mb-3">
              <div className="bg-gray-200 px-3 py-2 rounded rounded-bl-none">
                <div className="flex space-x-1">
                  <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                  <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>
      </div>
    </>
  );
}

export default ChatBot;
