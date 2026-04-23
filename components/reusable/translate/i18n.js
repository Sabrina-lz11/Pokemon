import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
// Inicializa a versão mobile
import ptBR from '../translate/br.json';
import { compatibilityFlags } from 'react-native-screens';
import { interpolate } from 'react-native-reanimated';
//consulta a biblioteca JSON de tradução

i18n.use (initReactI18next).init({
    compatibilityJSON: 'v3', // Analiza a versão JSON
    lng: 'pt-BR', // Define o idioma padrão como português brasileiro
    resources:{
        'pt-BR':{
            translation: ptBR.translation,
         }, // Usa o código de idioma correto
    },
    react:{
        useSuspense: false, // evita que essa função sempre rode em segundo plano
    },
    interpolation:{
        escapeValue: false,
    }
});

export default i18n;

// esse arquivo é reponsável por iniciar a tradução automática usando i19next