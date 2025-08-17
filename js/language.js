/* CIVIX Portal - Multi-Language Support */
/* Internationalization functionality for English, Spanish, and Filipino */

// Language translations
var translations = {
    'en': {
        // Navigation
        'nav_home': '🏠 Home',
        'nav_govwatch': '📊 GovWatch',
        'nav_eforms': '📝 E-Forms',
        'nav_healthtrack': '🏥 HealthTrack',
        'nav_pricepulse': '💰 PricePulse',
        'nav_educonnect': '🎓 EduConnect',
        'nav_inbox': '📧 Inbox',
        'nav_analytics': '📈 Analytics',
        'nav_projects': '🗺️ Projects',
        'nav_alerts': '🔔 Alerts',
        'nav_api': '🔧 API',
        
        // Common elements
        'btn_refresh': '🔄 Refresh',
        'btn_export': '💾 Export Data',
        'btn_save': '💾 Save',
        'btn_cancel': '❌ Cancel',
        'btn_submit': '✅ Submit',
        'btn_clear': '❌ Clear Form',
        'status_active': 'Active',
        'status_inactive': 'Inactive',
        'loading': 'Loading...',
        
        // Home page
        'home_title': 'CIVIX - The People\'s Portal',
        'home_subtitle': 'Your gateway to government services and information',
        'home_welcome': 'Welcome to CIVIX',
        'home_description': 'Access government services, track market prices, monitor public projects, and stay informed about policy changes.',
        
        // Alerts
        'alerts_title': 'Personalized Alert Center',
        'alerts_subtitle': 'Subscribe to price thresholds, scholarship deadlines, and government updates',
        'alerts_create_success': 'Alert created successfully!',
        'alerts_delete_confirm': 'Delete this alert?',
        'alerts_test_sent': 'Test alert sent!',
        
        // Analytics
        'analytics_title': 'Market Insights Dashboard',
        'analytics_subtitle': 'Historical trends and analytics for informed decision making',
        'analytics_export_success': 'Data exported successfully!',
        
        // Projects
        'projects_title': 'Public Projects Geographic Map',
        'projects_subtitle': 'Interactive map of roads, schools, hospitals under construction or planning',
        
        // API
        'api_title': 'Developer API Documentation',
        'api_subtitle': 'Read-only endpoints for NGOs and entrepreneurs to build complementary services',
        'api_key_request_success': 'API key request submitted successfully!',
        
        // Form labels
        'label_email': 'Email Address:',
        'label_phone': 'Phone Number:',
        'label_product': 'Product:',
        'label_threshold': 'Threshold:',
        'label_region': 'Region:',
        'label_organization': 'Organization Name:',
        'label_type': 'Type:',
        'label_description': 'Description:',
        
        // Messages
        'msg_fill_required': 'Please fill in all required fields.',
        'msg_invalid_email': 'Please enter a valid email address.',
        'msg_settings_saved': 'Settings saved successfully!',
        'msg_data_updated': 'Data updated successfully!',
        'msg_connection_error': 'Connection error. Please try again.',
        
        // Months
        'month_jan': 'January', 'month_feb': 'February', 'month_mar': 'March',
        'month_apr': 'April', 'month_may': 'May', 'month_jun': 'June',
        'month_jul': 'July', 'month_aug': 'August', 'month_sep': 'September',
        'month_oct': 'October', 'month_nov': 'November', 'month_dec': 'December'
    },
    
    'es': {
        // Navigation
        'nav_home': '🏠 Inicio',
        'nav_govwatch': '📊 Vigilancia Gov',
        'nav_eforms': '📝 Formularios-E',
        'nav_healthtrack': '🏥 Seguimiento Salud',
        'nav_pricepulse': '💰 Pulso Precios',
        'nav_educonnect': '🎓 Conexión Educativa',
        'nav_inbox': '📧 Buzón',
        'nav_analytics': '📈 Análisis',
        'nav_projects': '🗺️ Proyectos',
        'nav_alerts': '🔔 Alertas',
        'nav_api': '🔧 API',
        
        // Common elements
        'btn_refresh': '🔄 Actualizar',
        'btn_export': '💾 Exportar Datos',
        'btn_save': '💾 Guardar',
        'btn_cancel': '❌ Cancelar',
        'btn_submit': '✅ Enviar',
        'btn_clear': '❌ Limpiar Formulario',
        'status_active': 'Activo',
        'status_inactive': 'Inactivo',
        'loading': 'Cargando...',
        
        // Home page
        'home_title': 'CIVIX - Portal del Pueblo',
        'home_subtitle': 'Su puerta de entrada a servicios e información gubernamental',
        'home_welcome': 'Bienvenido a CIVIX',
        'home_description': 'Acceda a servicios gubernamentales, monitoree precios de mercado, siga proyectos públicos y manténgase informado sobre cambios de políticas.',
        
        // Alerts
        'alerts_title': 'Centro de Alertas Personalizadas',
        'alerts_subtitle': 'Suscríbase a umbrales de precios, fechas límite de becas y actualizaciones gubernamentales',
        'alerts_create_success': '¡Alerta creada exitosamente!',
        'alerts_delete_confirm': '¿Eliminar esta alerta?',
        'alerts_test_sent': '¡Alerta de prueba enviada!',
        
        // Analytics
        'analytics_title': 'Panel de Análisis de Mercado',
        'analytics_subtitle': 'Tendencias históricas y análisis para toma de decisiones informada',
        'analytics_export_success': '¡Datos exportados exitosamente!',
        
        // Projects
        'projects_title': 'Mapa Geográfico de Proyectos Públicos',
        'projects_subtitle': 'Mapa interactivo de carreteras, escuelas, hospitales en construcción o planificación',
        
        // API
        'api_title': 'Documentación API para Desarrolladores',
        'api_subtitle': 'Endpoints de solo lectura para ONGs y emprendedores para construir servicios complementarios',
        'api_key_request_success': '¡Solicitud de clave API enviada exitosamente!',
        
        // Form labels
        'label_email': 'Dirección de Correo:',
        'label_phone': 'Número de Teléfono:',
        'label_product': 'Producto:',
        'label_threshold': 'Umbral:',
        'label_region': 'Región:',
        'label_organization': 'Nombre de Organización:',
        'label_type': 'Tipo:',
        'label_description': 'Descripción:',
        
        // Messages
        'msg_fill_required': 'Por favor complete todos los campos requeridos.',
        'msg_invalid_email': 'Por favor ingrese una dirección de correo válida.',
        'msg_settings_saved': '¡Configuración guardada exitosamente!',
        'msg_data_updated': '¡Datos actualizados exitosamente!',
        'msg_connection_error': 'Error de conexión. Por favor intente de nuevo.',
        
        // Months
        'month_jan': 'Enero', 'month_feb': 'Febrero', 'month_mar': 'Marzo',
        'month_apr': 'Abril', 'month_may': 'Mayo', 'month_jun': 'Junio',
        'month_jul': 'Julio', 'month_aug': 'Agosto', 'month_sep': 'Septiembre',
        'month_oct': 'Octubre', 'month_nov': 'Noviembre', 'month_dec': 'Diciembre'
    },
    
    'tl': {
        // Navigation (Filipino/Tagalog)
        'nav_home': '🏠 Tahanan',
        'nav_govwatch': '📊 Bantay Gobyerno',
        'nav_eforms': '📝 E-Porms',
        'nav_healthtrack': '🏥 Subaybay Kalusugan',
        'nav_pricepulse': '💰 Pintig Presyo',
        'nav_educonnect': '🎓 Koneksyon Edukasyon',
        'nav_inbox': '📧 Inbox',
        'nav_analytics': '📈 Analytics',
        'nav_projects': '🗺️ Mga Proyekto',
        'nav_alerts': '🔔 Mga Alerta',
        'nav_api': '🔧 API',
        
        // Common elements
        'btn_refresh': '🔄 I-refresh',
        'btn_export': '💾 I-export ang Data',
        'btn_save': '💾 I-save',
        'btn_cancel': '❌ Kanselahin',
        'btn_submit': '✅ Ipasa',
        'btn_clear': '❌ Linisin ang Form',
        'status_active': 'Aktibo',
        'status_inactive': 'Hindi Aktibo',
        'loading': 'Naglo-load...',
        
        // Home page
        'home_title': 'CIVIX - Portal ng Mga Mamamayan',
        'home_subtitle': 'Ang inyong gateway sa mga serbisyo at impormasyon ng gobyerno',
        'home_welcome': 'Maligayang pagdating sa CIVIX',
        'home_description': 'Mag-access ng mga serbisyo ng gobyerno, subaybayan ang mga presyo sa merkado, bantayan ang mga pampublikong proyekto, at manatiling updated sa mga pagbabago sa patakaran.',
        
        // Alerts
        'alerts_title': 'Personalized Alert Center',
        'alerts_subtitle': 'Mag-subscribe sa mga threshold ng presyo, deadline ng scholarship, at mga update ng gobyerno',
        'alerts_create_success': 'Matagumpay na nai-create ang alert!',
        'alerts_delete_confirm': 'I-delete ang alert na ito?',
        'alerts_test_sent': 'Naipadala na ang test alert!',
        
        // Analytics
        'analytics_title': 'Market Insights Dashboard',
        'analytics_subtitle': 'Mga historical trends at analytics para sa informed decision making',
        'analytics_export_success': 'Matagumpay na na-export ang data!',
        
        // Projects
        'projects_title': 'Geographic Map ng mga Pampublikong Proyekto',
        'projects_subtitle': 'Interactive map ng mga kalsada, paaralan, ospital na nasa konstruksyon o pagpaplano',
        
        // API
        'api_title': 'Developer API Documentation',
        'api_subtitle': 'Read-only endpoints para sa mga NGO at entrepreneur na magbubuo ng complementary services',
        'api_key_request_success': 'Matagumpay na naisumite ang API key request!',
        
        // Form labels
        'label_email': 'Email Address:',
        'label_phone': 'Phone Number:',
        'label_product': 'Produkto:',
        'label_threshold': 'Threshold:',
        'label_region': 'Rehiyon:',
        'label_organization': 'Pangalan ng Organisasyon:',
        'label_type': 'Uri:',
        'label_description': 'Paglalarawan:',
        
        // Messages
        'msg_fill_required': 'Pakikumpletuhin ang lahat ng required fields.',
        'msg_invalid_email': 'Pakikilagay ng valid na email address.',
        'msg_settings_saved': 'Matagumpay na na-save ang mga setting!',
        'msg_data_updated': 'Matagumpay na na-update ang data!',
        'msg_connection_error': 'May error sa koneksyon. Pakisubukan ulit.',
        
        // Months
        'month_jan': 'Enero', 'month_feb': 'Pebrero', 'month_mar': 'Marso',
        'month_apr': 'Abril', 'month_may': 'Mayo', 'month_jun': 'Hunyo',
        'month_jul': 'Hulyo', 'month_aug': 'Agosto', 'month_sep': 'Setyembre',
        'month_oct': 'Oktubre', 'month_nov': 'Nobyembre', 'month_dec': 'Disyembre'
    },

    'fr': {
        // Navigation (French)
        'nav_home': '🏠 Accueil',
        'nav_govwatch': '📊 Surveillance Gouv',
        'nav_eforms': '📝 E-Formulaires',
        'nav_healthtrack': '🏥 Suivi Santé',
        'nav_pricepulse': '💰 Pulse Prix',
        'nav_educonnect': '🎓 Connexion Édu',
        'nav_inbox': '📧 Boîte de réception',
        'nav_analytics': '📈 Analyses',
        'nav_projects': '🗺️ Projets',
        'nav_alerts': '🔔 Alertes',
        'nav_api': '🔧 API',
        
        // Common elements
        'btn_refresh': '🔄 Actualiser',
        'btn_export': '💾 Exporter les données',
        'btn_save': '💾 Enregistrer',
        'btn_cancel': '❌ Annuler',
        'btn_submit': '✅ Soumettre',
        'btn_clear': '❌ Effacer le formulaire',
        'status_active': 'Actif',
        'status_inactive': 'Inactif',
        'loading': 'Chargement...',
        
        // Home page
        'home_title': 'CIVIX - Portail du Peuple',
        'home_subtitle': 'Votre passerelle vers les services et informations gouvernementaux',
        'home_welcome': 'Bienvenue sur CIVIX',
        'home_description': 'Accédez aux services gouvernementaux, surveillez les prix du marché, suivez les projets publics et restez informé des changements de politique.',
        
        // Alerts
        'alerts_title': 'Centre d\'Alertes Personnalisées',
        'alerts_subtitle': 'Abonnez-vous aux seuils de prix, échéances de bourses et mises à jour gouvernementales',
        'alerts_create_success': 'Alerte créée avec succès !',
        'alerts_delete_confirm': 'Supprimer cette alerte ?',
        'alerts_test_sent': 'Alerte de test envoyée !',
        
        // Analytics
        'analytics_title': 'Tableau de Bord d\'Analyses de Marché',
        'analytics_subtitle': 'Tendances historiques et analyses pour une prise de décision éclairée',
        'analytics_export_success': 'Données exportées avec succès !',
        
        // Projects
        'projects_title': 'Carte Géographique des Projets Publics',
        'projects_subtitle': 'Carte interactive des routes, écoles, hôpitaux en construction ou planification',
        
        // API
        'api_title': 'Documentation API Développeur',
        'api_subtitle': 'Points de terminaison en lecture seule pour les ONG et entrepreneurs pour créer des services complémentaires',
        'api_key_request_success': 'Demande de clé API soumise avec succès !',
        
        // Form labels
        'label_email': 'Adresse e-mail :',
        'label_phone': 'Numéro de téléphone :',
        'label_product': 'Produit :',
        'label_threshold': 'Seuil :',
        'label_region': 'Région :',
        'label_organization': 'Nom de l\'organisation :',
        'label_type': 'Type :',
        'label_description': 'Description :',
        
        // Messages
        'msg_fill_required': 'Veuillez remplir tous les champs obligatoires.',
        'msg_invalid_email': 'Veuillez saisir une adresse e-mail valide.',
        'msg_settings_saved': 'Paramètres enregistrés avec succès !',
        'msg_data_updated': 'Données mises à jour avec succès !',
        'msg_connection_error': 'Erreur de connexion. Veuillez réessayer.',
        
        // Months
        'month_jan': 'Janvier', 'month_feb': 'Février', 'month_mar': 'Mars',
        'month_apr': 'Avril', 'month_may': 'Mai', 'month_jun': 'Juin',
        'month_jul': 'Juillet', 'month_aug': 'Août', 'month_sep': 'Septembre',
        'month_oct': 'Octobre', 'month_nov': 'Novembre', 'month_dec': 'Décembre'
    },

    'de': {
        // Navigation (German)
        'nav_home': '🏠 Startseite',
        'nav_govwatch': '📊 RegierungsWatch',
        'nav_eforms': '📝 E-Formulare',
        'nav_healthtrack': '🏥 GesundheitsTrack',
        'nav_pricepulse': '💰 PreisPuls',
        'nav_educonnect': '🎓 BildungsConnect',
        'nav_inbox': '📧 Posteingang',
        'nav_analytics': '📈 Analysen',
        'nav_projects': '🗺️ Projekte',
        'nav_alerts': '🔔 Benachrichtigungen',
        'nav_api': '🔧 API',
        
        // Common elements
        'btn_refresh': '🔄 Aktualisieren',
        'btn_export': '💾 Daten exportieren',
        'btn_save': '💾 Speichern',
        'btn_cancel': '❌ Abbrechen',
        'btn_submit': '✅ Absenden',
        'btn_clear': '❌ Formular löschen',
        'status_active': 'Aktiv',
        'status_inactive': 'Inaktiv',
        'loading': 'Lädt...',
        
        // Home page
        'home_title': 'CIVIX - Das Volksportal',
        'home_subtitle': 'Ihr Zugang zu Regierungsdiensten und Informationen',
        'home_welcome': 'Willkommen bei CIVIX',
        'home_description': 'Zugriff auf Regierungsdienste, Marktpreise überwachen, öffentliche Projekte verfolgen und über Politikänderungen informiert bleiben.',
        
        // Alerts
        'alerts_title': 'Personalisiertes Benachrichtigungszentrum',
        'alerts_subtitle': 'Abonnieren Sie Preisschwellen, Stipendienfristen und Regierungsupdates',
        'alerts_create_success': 'Benachrichtigung erfolgreich erstellt!',
        'alerts_delete_confirm': 'Diese Benachrichtigung löschen?',
        'alerts_test_sent': 'Test-Benachrichtigung gesendet!',
        
        // Analytics
        'analytics_title': 'Markteinblicke Dashboard',
        'analytics_subtitle': 'Historische Trends und Analysen für fundierte Entscheidungen',
        'analytics_export_success': 'Daten erfolgreich exportiert!',
        
        // Projects
        'projects_title': 'Geografische Karte öffentlicher Projekte',
        'projects_subtitle': 'Interaktive Karte von Straßen, Schulen, Krankenhäusern im Bau oder in Planung',
        
        // API
        'api_title': 'Entwickler-API-Dokumentation',
        'api_subtitle': 'Nur-Lese-Endpunkte für NGOs und Unternehmer zum Aufbau ergänzender Dienste',
        'api_key_request_success': 'API-Schlüssel-Anfrage erfolgreich übermittelt!',
        
        // Form labels
        'label_email': 'E-Mail-Adresse:',
        'label_phone': 'Telefonnummer:',
        'label_product': 'Produkt:',
        'label_threshold': 'Schwellenwert:',
        'label_region': 'Region:',
        'label_organization': 'Organisationsname:',
        'label_type': 'Typ:',
        'label_description': 'Beschreibung:',
        
        // Messages
        'msg_fill_required': 'Bitte füllen Sie alle erforderlichen Felder aus.',
        'msg_invalid_email': 'Bitte geben Sie eine gültige E-Mail-Adresse ein.',
        'msg_settings_saved': 'Einstellungen erfolgreich gespeichert!',
        'msg_data_updated': 'Daten erfolgreich aktualisiert!',
        'msg_connection_error': 'Verbindungsfehler. Bitte versuchen Sie es erneut.',
        
        // Months
        'month_jan': 'Januar', 'month_feb': 'Februar', 'month_mar': 'März',
        'month_apr': 'April', 'month_may': 'Mai', 'month_jun': 'Juni',
        'month_jul': 'Juli', 'month_aug': 'August', 'month_sep': 'September',
        'month_oct': 'Oktober', 'month_nov': 'November', 'month_dec': 'Dezember'
    },

    'hi': {
        // Navigation (Hindi)
        'nav_home': '🏠 होम',
        'nav_govwatch': '📊 सरकारी निगरानी',
        'nav_eforms': '📝 ई-फॉर्म',
        'nav_healthtrack': '🏥 स्वास्थ्य ट्रैक',
        'nav_pricepulse': '💰 मूल्य पल्स',
        'nav_educonnect': '🎓 शिक्षा कनेक्ट',
        'nav_inbox': '📧 इनबॉक्स',
        'nav_analytics': '📈 विश्लेषण',
        'nav_projects': '🗺️ परियोजनाएं',
        'nav_alerts': '🔔 अलर्ट',
        'nav_api': '🔧 एपीआई',
        
        // Common elements
        'btn_refresh': '🔄 रिफ्रेश',
        'btn_export': '💾 डेटा निर्यात',
        'btn_save': '💾 सेव',
        'btn_cancel': '❌ रद्द करें',
        'btn_submit': '✅ जमा करें',
        'btn_clear': '❌ फॉर्म साफ करें',
        'status_active': 'सक्रिय',
        'status_inactive': 'निष्क्रिय',
        'loading': 'लोड हो रहा है...',
        
        // Home page
        'home_title': 'CIVIX - जनता का पोर्टल',
        'home_subtitle': 'सरकारी सेवाओं और जानकारी के लिए आपका गेटवे',
        'home_welcome': 'CIVIX में आपका स्वागत है',
        'home_description': 'सरकारी सेवाओं तक पहुंच, बाजार की कीमतों की निगरानी, सार्वजनिक परियोजनाओं को ट्रैक करें और नीति परिवर्तनों के बारे में सूचित रहें।',
        
        // Alerts
        'alerts_title': 'व्यक्तिगत अलर्ट केंद्र',
        'alerts_subtitle': 'मूल्य सीमा, छात्रवृत्ति की समय सीमा और सरकारी अपडेट की सदस्यता लें',
        'alerts_create_success': 'अलर्ट सफलतापूर्वक बनाया गया!',
        'alerts_delete_confirm': 'इस अलर्ट को हटाएं?',
        'alerts_test_sent': 'टेस्ट अलर्ट भेजा गया!',
        
        // Analytics
        'analytics_title': 'बाजार अंतर्दृष्टि डैशबोर्ड',
        'analytics_subtitle': 'सूचित निर्णय लेने के लिए ऐतिहासिक रुझान और विश्लेषण',
        'analytics_export_success': 'डेटा सफलतापूर्वक निर्यात किया गया!',
        
        // Projects
        'projects_title': 'सार्वजनिक परियोजनाओं का भौगोलिक मानचित्र',
        'projects_subtitle': 'निर्माणाधीन या नियोजित सड़कों, स्कूलों, अस्पतालों का इंटरैक्टिव मानचित्र',
        
        // API
        'api_title': 'डेवलपर एपीआई दस्तावेजीकरण',
        'api_subtitle': 'एनजीओ और उद्यमियों के लिए पूरक सेवाएं बनाने हेतु रीड-ओनली एंडपॉइंट्स',
        'api_key_request_success': 'एपीआई की अनुरोध सफलतापूर्वक जमा की गई!',
        
        // Form labels
        'label_email': 'ईमेल पता:',
        'label_phone': 'फोन नंबर:',
        'label_product': 'उत्पाद:',
        'label_threshold': 'सीमा:',
        'label_region': 'क्षेत्र:',
        'label_organization': 'संगठन का नाम:',
        'label_type': 'प्रकार:',
        'label_description': 'विवरण:',
        
        // Messages
        'msg_fill_required': 'कृपया सभी आवश्यक फ़ील्ड भरें।',
        'msg_invalid_email': 'कृपया एक वैध ईमेल पता दर्ज करें।',
        'msg_settings_saved': 'सेटिंग्स सफलतापूर्वक सेव की गईं!',
        'msg_data_updated': 'डेटा सफलतापूर्वक अपडेट किया गया!',
        'msg_connection_error': 'कनेक्शन त्रुटि। कृपया पुनः प्रयास करें।',
        
        // Months
        'month_jan': 'जनवरी', 'month_feb': 'फरवरी', 'month_mar': 'मार्च',
        'month_apr': 'अप्रैल', 'month_may': 'मई', 'month_jun': 'जून',
        'month_jul': 'जुलाई', 'month_aug': 'अगस्त', 'month_sep': 'सितंबर',
        'month_oct': 'अक्टूबर', 'month_nov': 'नवंबर', 'month_dec': 'दिसंबर'
    },

    'ta': {
        // Navigation (Tamil)
        'nav_home': '🏠 முகப்பு',
        'nav_govwatch': '📊 அரசு கண்காணிப்பு',
        'nav_eforms': '📝 மின்-படிவங்கள்',
        'nav_healthtrack': '🏥 ஆரோக்கிய கண்காணிப்பு',
        'nav_pricepulse': '💰 விலை துடிப்பு',
        'nav_educonnect': '🎓 கல்வி இணைப்பு',
        'nav_inbox': '📧 இன்பாக்ஸ்',
        'nav_analytics': '📈 பகுப்பாய்வு',
        'nav_projects': '🗺️ திட்டங்கள்',
        'nav_alerts': '🔔 எச்சரிக்கைகள்',
        'nav_api': '🔧 API',
        
        // Common elements
        'btn_refresh': '🔄 புதுப்பிக்க',
        'btn_export': '💾 தரவு ஏற்றுமதி',
        'btn_save': '💾 சேமிக்க',
        'btn_cancel': '❌ ரத்து செய்',
        'btn_submit': '✅ சமர்பிக்க',
        'btn_clear': '❌ படிவத்தை அழிக்க',
        'status_active': 'செயலில்',
        'status_inactive': 'செயலற்ற',
        'loading': 'ஏற்றுகிறது...',
        
        // Home page
        'home_title': 'CIVIX - மக்களின் போர்ட்டல்',
        'home_subtitle': 'அரசாங்க சேவைகள் மற்றும் தகவல்களுக்கான உங்கள் நுழைவாயில்',
        'home_welcome': 'CIVIX-க்கு வரவேற்கிறோம்',
        'home_description': 'அரசாங்க சேவைகளை அணுகவும், சந்தை விலைகளைக் கண்காணிக்கவும், பொதுத் திட்டங்களைத் தொடர்ந்து கண்காணிக்கவும், கொள்கை மாற்றங்களைப் பற்றி அறிந்திருக்கவும்.',
        
        // Alerts
        'alerts_title': 'தனிப்பயனாக்கப்பட்ட எச்சரிக்கை மையம்',
        'alerts_subtitle': 'விலை வரம்புகள், உதவித்தொகை காலக்கெடுவு மற்றும் அரசாங்க புதுப்பிப்புகளுக்கு சந்தா செலுத்தவும்',
        'alerts_create_success': 'எச்சரிக்கை வெற்றிகரமாக உருவாக்கப்பட்டது!',
        'alerts_delete_confirm': 'இந்த எச்சரிக்கையை நீக்கவா?',
        'alerts_test_sent': 'சோதனை எச்சரிக்கை அனுப்பப்பட்டது!',
        
        // Analytics
        'analytics_title': 'சந்தை நுண்ணறிவு டாஷ்போர்டு',
        'analytics_subtitle': 'தகவலறிந்த முடிவு எடுப்பதற்கான வரலாற்று போக்குகள் மற்றும் பகுப்பாய்வுகள்',
        'analytics_export_success': 'தரவு வெற்றிகரமாக ஏற்றுமதி செய்யப்பட்டது!',
        
        // Projects
        'projects_title': 'பொதுத் திட்டங்களின் புவியியல் வரைபடம்',
        'projects_subtitle': 'கட்டுமானத்தில் அல்லது திட்டமிடலில் உள்ள சாலைகள், பள்ளிகள், மருத்துவமனைகளின் ஊடாடும் வரைபடம்',
        
        // API
        'api_title': 'உருவாக்குநர் API ஆவணம்',
        'api_subtitle': 'NGO மற்றும் தொழில்முனைவோர் நிரப்பு சேவைகளை உருவாக்குவதற்கான படிக்க-மட்டும் endpoints',
        'api_key_request_success': 'API கீ கோரிக்கை வெற்றிகரமாக சமர்பிக்கப்பட்டது!',
        
        // Form labels
        'label_email': 'மின்னஞ்சல் முகவரி:',
        'label_phone': 'தொலைபேசி எண்:',
        'label_product': 'தயாரிப்பு:',
        'label_threshold': 'வரம்பு:',
        'label_region': 'பகுதி:',
        'label_organization': 'நிறுவன பெயர்:',
        'label_type': 'வகை:',
        'label_description': 'விளக்கம்:',
        
        // Messages
        'msg_fill_required': 'தயவுசெய்து அனைத்து தேவையான புலங்களையும் நிரப்பவும்.',
        'msg_invalid_email': 'தயவுசெய்து சரியான மின்னஞ்சல் முகவரியை உள்ளிடவும்.',
        'msg_settings_saved': 'அமைப்புகள் வெற்றிகரமாக சேமிக்கப்பட்டன!',
        'msg_data_updated': 'தரவு வெற்றிகரமாக புதுப்பிக்கப்பட்டது!',
        'msg_connection_error': 'இணைப்பு பிழை. தயவுசெய்து மீண்டும் முயற்சிக்கவும்.',
        
        // Months
        'month_jan': 'ஜனவரி', 'month_feb': 'பிப்ரவரி', 'month_mar': 'மார்ச்',
        'month_apr': 'ஏப்ரல்', 'month_may': 'மே', 'month_jun': 'ஜூன்',
        'month_jul': 'ஜூலை', 'month_aug': 'ஆகஸ்ட்', 'month_sep': 'செப்டம்பர்',
        'month_oct': 'அக்டோபர்', 'month_nov': 'நவம்பர்', 'month_dec': 'டிசம்பர்'
    },

    'te': {
        // Navigation (Telugu)
        'nav_home': '🏠 హోమ్',
        'nav_govwatch': '📊 ప్రభుత్వ నిఘా',
        'nav_eforms': '📝 ఇ-ఫారమ్‌లు',
        'nav_healthtrack': '🏥 ఆరోగ్య ట్రాక్',
        'nav_pricepulse': '💰 ధర పల్స్',
        'nav_educonnect': '🎓 విద్యా కనెక్ట్',
        'nav_inbox': '📧 ఇన్‌బాక్స్',
        'nav_analytics': '📈 విశ్లేషణలు',
        'nav_projects': '🗺️ ప్రాజెక్టులు',
        'nav_alerts': '🔔 హెచ్చరికలు',
        'nav_api': '🔧 API',
        
        // Common elements
        'btn_refresh': '🔄 రిఫ్రెష్',
        'btn_export': '💾 డేటా ఎక్స్‌పోర్ట్',
        'btn_save': '💾 సేవ్',
        'btn_cancel': '❌ రద్దు చేయి',
        'btn_submit': '✅ సమర్పించు',
        'btn_clear': '❌ ఫారమ్ క్లియర్ చేయి',
        'status_active': 'క్రియాశీల',
        'status_inactive': 'నిష్క్రియ',
        'loading': 'లోడ్ అవుతోంది...',
        
        // Home page
        'home_title': 'CIVIX - ప్రజల పోర్టల్',
        'home_subtitle': 'ప్రభుత్వ సేవలు మరియు సమాచారానికి మీ గేట్‌వే',
        'home_welcome': 'CIVIX కు స్వాగతం',
        'home_description': 'ప్రభుత్వ సేవలను యాక్సెస్ చేయండి, మార్కెట్ ధరలను ట్రాక్ చేయండి, పబ్లిక్ ప్రాజెక్టులను మానిటర్ చేయండి మరియు పాలసీ మార్పుల గురించి తెలుసుకోండి.',
        
        // Alerts
        'alerts_title': 'వ్యక్తిగతీకరించిన హెచ్చరిక కేంద్రం',
        'alerts_subtitle': 'ధర పరిమితులు, స్కాలర్‌షిప్ గడువులు మరియు ప్రభుత్వ అప్‌డేట్‌లకు సబ్‌స్క్రైబ్ చేయండి',
        'alerts_create_success': 'హెచ్చరిక విజయవంతంగా సృష్టించబడింది!',
        'alerts_delete_confirm': 'ఈ హెచ్చరికను తొలగించాలా?',
        'alerts_test_sent': 'టెస్ట్ హెచ్చరిక పంపబడింది!',
        
        // Analytics
        'analytics_title': 'మార్కెట్ ఇన్‌సైట్స్ డాష్‌బోర్డ్',
        'analytics_subtitle': 'సమాచార ఆధారిత నిర్ణయాల కోసం చారిత్రిక ట్రెండ్‌లు మరియు విశ్లేషణలు',
        'analytics_export_success': 'డేటా విజయవంతంగా ఎక్స్‌పోర్ట్ చేయబడింది!',
        
        // Projects
        'projects_title': 'పబ్లిక్ ప్రాజెక్టుల భౌగోళిక మ్యాప్',
        'projects_subtitle': 'నిర్మాణాధీనంలో లేదా ప్లానింగ్‌లో ఉన్న రోడ్లు, పాఠశాలలు, ఆసుపత్రుల ఇంటరాక్టివ్ మ్యాప్',
        
        // API
        'api_title': 'డెవలపర్ API డాక్యుమెంటేషన్',
        'api_subtitle': 'NGO లు మరియు వ్యవసాయదారులు పూరక సేవలను నిర్మించడానికి రీడ్-ఓన్లీ ఎండ్‌పాయింట్‌లు',
        'api_key_request_success': 'API కీ అభ్యర్థన విజయవంతంగా సమర్పించబడింది!',
        
        // Form labels
        'label_email': 'ఇమెయిల్ చిరునామా:',
        'label_phone': 'ఫోన్ నంబర్:',
        'label_product': 'ఉత్పత్తి:',
        'label_threshold': 'పరిమితి:',
        'label_region': 'ప్రాంతం:',
        'label_organization': 'సంస్థ పేరు:',
        'label_type': 'రకం:',
        'label_description': 'వివరణ:',
        
        // Messages
        'msg_fill_required': 'దయచేసి అన్ని అవసరమైన ఫీల్డ్‌లను పూర్తి చేయండి.',
        'msg_invalid_email': 'దయచేసి సరైన ఇమెయిల్ చిరునామాను నమోదు చేయండి.',
        'msg_settings_saved': 'సెట్టింగులు విజయవంతంగా సేవ్ చేయబడ్డాయి!',
        'msg_data_updated': 'డేటా విజయవంతంగా అప్‌డేట్ చేయబడింది!',
        'msg_connection_error': 'కనెక్షన్ లోపం. దయచేసి మళ్లీ ప్రయత్నించండి.',
        
        // Months
        'month_jan': 'జనవరి', 'month_feb': 'ఫిబ్రవరి', 'month_mar': 'మార్చి',
        'month_apr': 'ఏప్రిల్', 'month_may': 'మే', 'month_jun': 'జూన్',
        'month_jul': 'జూలై', 'month_aug': 'ఆగస్టు', 'month_sep': 'సెప్టెంబర్',
        'month_oct': 'అక్టోబర్', 'month_nov': 'నవంబర్', 'month_dec': 'డిసెంబర్'
    },

    'bn': {
        // Navigation (Bengali)
        'nav_home': '🏠 হোম',
        'nav_govwatch': '📊 সরকারি নজরদারি',
        'nav_eforms': '📝 ই-ফর্ম',
        'nav_healthtrack': '🏥 স্বাস্থ্য ট্র্যাক',
        'nav_pricepulse': '💰 দাম পালস',
        'nav_educonnect': '🎓 শিক্ষা সংযোগ',
        'nav_inbox': '📧 ইনবক্স',
        'nav_analytics': '📈 বিশ্লেষণ',
        'nav_projects': '🗺️ প্রকল্প',
        'nav_alerts': '🔔 সতর্কতা',
        'nav_api': '🔧 API',
        
        // Common elements
        'btn_refresh': '🔄 রিফ্রেশ',
        'btn_export': '💾 ডেটা এক্সপোর্ট',
        'btn_save': '💾 সেভ',
        'btn_cancel': '❌ বাতিল',
        'btn_submit': '✅ জমা দিন',
        'btn_clear': '❌ ফর্ম পরিষ্কার',
        'status_active': 'সক্রিয়',
        'status_inactive': 'নিষ্ক্রিয়',
        'loading': 'লোড হচ্ছে...',
        
        // Home page
        'home_title': 'CIVIX - জনগণের পোর্টাল',
        'home_subtitle': 'সরকারি সেবা এবং তথ্যের জন্য আপনার প্রবেশদ্বার',
        'home_welcome': 'CIVIX-এ স্বাগতম',
        'home_description': 'সরকারি সেবা অ্যাক্সেস করুন, বাজারের দাম ট্র্যাক করুন, পাবলিক প্রকল্প মনিটর করুন এবং নীতির পরিবর্তন সম্পর্কে অবগত থাকুন।',
        
        // Alerts
        'alerts_title': 'ব্যক্তিগতকৃত সতর্কতা কেন্দ্র',
        'alerts_subtitle': 'দামের সীমা, বৃত্তির সময়সীমা এবং সরকারি আপডেটের জন্য সাবস্ক্রাইব করুন',
        'alerts_create_success': 'সতর্কতা সফলভাবে তৈরি হয়েছে!',
        'alerts_delete_confirm': 'এই সতর্কতা মুছে ফেলবেন?',
        'alerts_test_sent': 'পরীক্ষা সতর্কতা পাঠানো হয়েছে!',
        
        // Analytics
        'analytics_title': 'বাজার অন্তর্দৃষ্টি ড্যাশবোর্ড',
        'analytics_subtitle': 'তথ্যভিত্তিক সিদ্ধান্তের জন্য ঐতিহাসিক প্রবণতা এবং বিশ্লেষণ',
        'analytics_export_success': 'ডেটা সফলভাবে এক্সপোর্ট হয়েছে!',
        
        // Projects
        'projects_title': 'পাবলিক প্রকল্পের ভৌগোলিক মানচিত্র',
        'projects_subtitle': 'নির্মাণাধীন বা পরিকল্পনায় থাকা রাস্তা, স্কুল, হাসপাতালের ইন্টারঅ্যাক্টিভ মানচিত্র',
        
        // API
        'api_title': 'ডেভেলপার API ডকুমেন্টেশন',
        'api_subtitle': 'NGO এবং উদ্যোক্তাদের পরিপূরক সেবা তৈরির জন্য রিড-অনলি এন্ডপয়েন্ট',
        'api_key_request_success': 'API কী অনুরোধ সফলভাবে জমা দেওয়া হয়েছে!',
        
        // Form labels
        'label_email': 'ইমেইল ঠিকানা:',
        'label_phone': 'ফোন নম্বর:',
        'label_product': 'পণ্য:',
        'label_threshold': 'সীমা:',
        'label_region': 'অঞ্চল:',
        'label_organization': 'সংস্থার নাম:',
        'label_type': 'ধরন:',
        'label_description': 'বিবরণ:',
        
        // Messages
        'msg_fill_required': 'অনুগ্রহ করে সব প্রয়োজনীয় ক্ষেত্র পূরণ করুন।',
        'msg_invalid_email': 'অনুগ্রহ করে একটি বৈধ ইমেইল ঠিকানা দিন।',
        'msg_settings_saved': 'সেটিংস সফলভাবে সেভ হয়েছে!',
        'msg_data_updated': 'ডেটা সফলভাবে আপডেট হয়েছে!',
        'msg_connection_error': 'সংযোগ ত্রুটি। অনুগ্রহ করে আবার চেষ্টা করুন।',
        
        // Months
        'month_jan': 'জানুয়ারি', 'month_feb': 'ফেব্রুয়ারি', 'month_mar': 'মার্চ',
        'month_apr': 'এপ্রিল', 'month_may': 'মে', 'month_jun': 'জুন',
        'month_jul': 'জুলাই', 'month_aug': 'আগস্ট', 'month_sep': 'সেপ্টেম্বর',
        'month_oct': 'অক্টোবর', 'month_nov': 'নভেম্বর', 'month_dec': 'ডিসেম্বর'
    },

    'mr': {
        // Navigation (Marathi)
        'nav_home': '🏠 होम',
        'nav_govwatch': '📊 सरकारी निरीक्षण',
        'nav_eforms': '📝 ई-फॉर्म',
        'nav_healthtrack': '🏥 आरोग्य ट्रॅक',
        'nav_pricepulse': '💰 किंमत नाडी',
        'nav_educonnect': '🎓 शिक्षण कनेक्ट',
        'nav_inbox': '📧 इनबॉक्स',
        'nav_analytics': '📈 विश्लेषण',
        'nav_projects': '🗺️ प्रकल्प',
        'nav_alerts': '🔔 इशारे',
        'nav_api': '🔧 API',
        
        // Common elements
        'btn_refresh': '🔄 रिफ्रेश',
        'btn_export': '💾 डेटा निर्यात',
        'btn_save': '💾 सेव्ह',
        'btn_cancel': '❌ रद्द करा',
        'btn_submit': '✅ सबमिट करा',
        'btn_clear': '❌ फॉर्म साफ करा',
        'status_active': 'सक्रिय',
        'status_inactive': 'निष्क्रिय',
        'loading': 'लोड होत आहे...',
        
        // Home page
        'home_title': 'CIVIX - जनतेचे पोर्टल',
        'home_subtitle': 'सरकारी सेवा आणि माहितीसाठी तुमचे प्रवेशद्वार',
        'home_welcome': 'CIVIX मध्ये आपले स्वागत आहे',
        'home_description': 'सरकारी सेवांमध्ये प्रवेश करा, बाजारातील किंमती ट्रॅक करा, सार्वजनिक प्रकल्पांचे निरीक्षण करा आणि धोरण बदलांबद्दल माहिती ठेवा.',
        
        // Alerts
        'alerts_title': 'वैयक्तिकृत इशारा केंद्र',
        'alerts_subtitle': 'किंमत मर्यादा, शिष्यवृत्ती मुदत आणि सरकारी अपडेट्ससाठी सबस्क्राइब करा',
        'alerts_create_success': 'इशारा यशस्वीरीत्या तयार केला!',
        'alerts_delete_confirm': 'हा इशारा डिलीट करायचा?',
        'alerts_test_sent': 'चाचणी इशारा पाठवला!',
        
        // Analytics
        'analytics_title': 'बाजार अंतर्दृष्टी डॅशबोर्ड',
        'analytics_subtitle': 'माहितीपूर्ण निर्णयांसाठी ऐतिहासिक ट्रेंड आणि विश्लेषण',
        'analytics_export_success': 'डेटा यशस्वीरीत्या निर्यात केला!',
        
        // Projects
        'projects_title': 'सार्वजनिक प्रकल्पांचा भौगोलिक नकाशा',
        'projects_subtitle': 'बांधकामाधीन किंवा नियोजनात असलेल्या रस्त्या, शाळा, रुग्णालयांचा इंटरॅक्टिव्ह नकाशा',
        
        // API
        'api_title': 'डेव्हलपर API डॉक्युमेंटेशन',
        'api_subtitle': 'NGO आणि उद्योजकांसाठी पूरक सेवा तयार करण्यासाठी रीड-ओन्ली एंडपॉइंट्स',
        'api_key_request_success': 'API की विनंती यशस्वीरीत्या सबमिट केली!',
        
        // Form labels
        'label_email': 'ईमेल पत्ता:',
        'label_phone': 'फोन नंबर:',
        'label_product': 'उत्पादन:',
        'label_threshold': 'मर्यादा:',
        'label_region': 'प्रदेश:',
        'label_organization': 'संस्थेचे नाव:',
        'label_type': 'प्रकार:',
        'label_description': 'वर्णन:',
        
        // Messages
        'msg_fill_required': 'कृपया सर्व आवश्यक फील्ड भरा.',
        'msg_invalid_email': 'कृपया वैध ईमेल पत्ता टाका.',
        'msg_settings_saved': 'सेटिंग्ज यशस्वीरीत्या सेव्ह केल्या!',
        'msg_data_updated': 'डेटा यशस्वीरीत्या अपडेट केला!',
        'msg_connection_error': 'कनेक्शन एरर. कृपया पुन्हा प्रयत्न करा.',
        
        // Months
        'month_jan': 'जानेवारी', 'month_feb': 'फेब्रुवारी', 'month_mar': 'मार्च',
        'month_apr': 'एप्रिल', 'month_may': 'मे', 'month_jun': 'जून',
        'month_jul': 'जुलै', 'month_aug': 'ऑगस्ट', 'month_sep': 'सप्टेंबर',
        'month_oct': 'ऑक्टोबर', 'month_nov': 'नोव्हेंबर', 'month_dec': 'डिसेंबर'
    }
};

// Current language
var currentLanguage = 'en';

// Initialize language system
function initLanguage() {
    // Try to detect browser language
    var browserLang = navigator.language || navigator.userLanguage;
    if (browserLang) {
        var langCode = browserLang.substring(0, 2).toLowerCase();
        if (translations[langCode]) {
            currentLanguage = langCode;
        }
    }
    
    // Check for saved language preference
    if (typeof(Storage) !== "undefined" && localStorage.getItem('civix_language')) {
        currentLanguage = localStorage.getItem('civix_language');
    }

    const homeLangSelect = document.getElementById('homeLangSelect');
    if (homeLangSelect) {
        homeLangSelect.value = currentLanguage;
    }
    
    applyLanguage();
}

// Change language
function changeLanguage(langCode) {
    if (translations[langCode]) {
        currentLanguage = langCode;
        
        // Save preference
        if (typeof(Storage) !== "undefined") {
            localStorage.setItem('civix_language', langCode);
        }
        
        applyLanguage();
        
        // Reload page content
        if (window.location.pathname.indexOf('analytics.html') > -1) {
            refreshAnalytics();
        } else if (window.location.pathname.indexOf('projects.html') > -1) {
            refreshMap();
        } else if (window.location.pathname.indexOf('alerts.html') > -1) {
            updateAlertStatistics();
        }
    }
}

// Apply current language to page
function applyLanguage() {
    var lang = translations[currentLanguage];
    if (!lang) return;
    
    // Update elements with data-translate attribute
    var elements = document.querySelectorAll('[data-translate]');
    for (var i = 0; i < elements.length; i++) {
        var element = elements[i];
        var key = element.getAttribute('data-translate');
        if (lang[key]) {
            element.innerHTML = lang[key];
        }
    }
    
    // Update navigation links
    updateNavigation();
    
    // Update form placeholders
    updateFormPlaceholders();
    
    // Update page titles
    updatePageTitles();
}

// Update navigation elements
function updateNavigation() {
    var lang = translations[currentLanguage];
    
    // Update navigation links based on current page
    var navLinks = document.querySelectorAll('.nav-link');
    for (var i = 0; i < navLinks.length; i++) {
        var link = navLinks[i];
        var href = link.getAttribute('href');
        
        if (href && href.indexOf('index.html') > -1) {
            link.innerHTML = lang['nav_home'];
        } else if (href && href.indexOf('govwatch.html') > -1) {
            link.innerHTML = lang['nav_govwatch'];
        } else if (href && href.indexOf('eforms.html') > -1) {
            link.innerHTML = lang['nav_eforms'];
        } else if (href && href.indexOf('healthtrack.html') > -1) {
            link.innerHTML = lang['nav_healthtrack'];
        } else if (href && href.indexOf('pricepulse.html') > -1) {
            link.innerHTML = lang['nav_pricepulse'];
        } else if (href && href.indexOf('educonnect.html') > -1) {
            link.innerHTML = lang['nav_educonnect'];
        } else if (href && href.indexOf('inbox.html') > -1) {
            link.innerHTML = lang['nav_inbox'];
        } else if (href && href.indexOf('analytics.html') > -1) {
            link.innerHTML = lang['nav_analytics'];
        } else if (href && href.indexOf('projects.html') > -1) {
            link.innerHTML = lang['nav_projects'];
        } else if (href && href.indexOf('alerts.html') > -1) {
            link.innerHTML = lang['nav_alerts'];
        } else if (href && href.indexOf('api.html') > -1) {
            link.innerHTML = lang['nav_api'];
        }
    }
}

// Update form placeholders
function updateFormPlaceholders() {
    var lang = translations[currentLanguage];
    
    // Email inputs
    var emailInputs = document.querySelectorAll('input[type="email"], input[placeholder*="email"]');
    for (var i = 0; i < emailInputs.length; i++) {
        emailInputs[i].placeholder = lang['label_email'].replace(':', '');
    }
    
    // Phone inputs
    var phoneInputs = document.querySelectorAll('input[placeholder*="phone"], input[placeholder*="555"]');
    for (var j = 0; j < phoneInputs.length; j++) {
        phoneInputs[j].placeholder = lang['label_phone'].replace(':', '');
    }
}

// Update page titles
function updatePageTitles() {
    var lang = translations[currentLanguage];
    var pathname = window.location.pathname;
    
    if (pathname.indexOf('analytics.html') > -1) {
        document.title = lang['analytics_title'] + ' - CIVIX Portal';
    } else if (pathname.indexOf('projects.html') > -1) {
        document.title = lang['projects_title'] + ' - CIVIX Portal';
    } else if (pathname.indexOf('alerts.html') > -1) {
        document.title = lang['alerts_title'] + ' - CIVIX Portal';
    } else if (pathname.indexOf('api.html') > -1) {
        document.title = lang['api_title'] + ' - CIVIX Portal';
    }
}

// Get translated text
function getText(key) {
    var lang = translations[currentLanguage];
    return lang && lang[key] ? lang[key] : key;
}

// Get translated message with parameters
function getTextWithParams(key, params) {
    var text = getText(key);
    if (params && typeof params === 'object') {
        for (var param in params) {
            text = text.replace('{' + param + '}', params[param]);
        }
    }
    return text;
}

// Format date according to current language
function formatDateLocalized(date) {
    var lang = translations[currentLanguage];
    var month = lang['month_' + ['jan','feb','mar','apr','may','jun',
                                'jul','aug','sep','oct','nov','dec'][date.getMonth()]];
    
    if (currentLanguage === 'en') {
        return month + ' ' + date.getDate() + ', ' + date.getFullYear();
    } else if (currentLanguage === 'es') {
        return date.getDate() + ' de ' + month + ' de ' + date.getFullYear();
    } else if (currentLanguage === 'tl') {
        return month + ' ' + date.getDate() + ', ' + date.getFullYear();
    }
    
    return date.toLocaleDateString();
}

// Add language selector to page
function addLanguageSelector() {
    var selector = document.createElement('div');
    selector.className = 'language-selector';
    selector.innerHTML = 
        '<select id="languageSelect" onchange="changeLanguage(this.value)" style="font-size: 11px; margin-left: 8px;">' +
        '<option value="en"' + (currentLanguage === 'en' ? ' selected' : '') + '>English</option>' +
        '<option value="es"' + (currentLanguage === 'es' ? ' selected' : '') + '>Español</option>' +
        '<option value="tl"' + (currentLanguage === 'tl' ? ' selected' : '') + '>Filipino</option>' +
        '<option value="fr"' + (currentLanguage === 'fr' ? ' selected' : '') + '>Français</option>' +
        '<option value="de"' + (currentLanguage === 'de' ? ' selected' : '') + '>Deutsch</option>' +
        '<option value="hi"' + (currentLanguage === 'hi' ? ' selected' : '') + '>हिन्दी (Hindi)</option>' +
        '<option value="ta"' + (currentLanguage === 'ta' ? ' selected' : '') + '>தமிழ் (Tamil)</option>' +
        '<option value="te"' + (currentLanguage === 'te' ? ' selected' : '') + '>తెలుగు (Telugu)</option>' +
        '<option value="bn"' + (currentLanguage === 'bn' ? ' selected' : '') + '>বাংলা (Bengali)</option>' +
        '<option value="mr"' + (currentLanguage === 'mr' ? ' selected' : '') + '>मराठी (Marathi)</option>' +
        '</select>';
    
    // Add to navigation bar
    var navCell = document.querySelector('.nav-cell');
    if (navCell) {
        navCell.appendChild(selector);
    }
}

// Initialize language system when page loads
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function() {
        initLanguage();
        addLanguageSelector();
    });
} else {
    initLanguage();
    addLanguageSelector();
}