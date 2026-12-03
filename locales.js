// The seven entries on each line follow the language menu order below.
window.yardText = (() => {
  const languages = ['zh-CN','en','zh-TW','ja','es','de','fr'];
  const rows = {
    brand1:'拆楼|Block|拆樓|解体|Block|Block|Block',
    brand2:'现场|break|現場|現場|break|break|break',
    yard:'现场|Yard|現場|現場|Obra|Baustelle|Chantier',
    workshop:'工坊|Workshop|工坊|工房|Taller|Werkstatt|Atelier',
    awards:'成就|Awards|成就|実績|Logros|Erfolge|Succès',
    privacy:'隐私与联系|Privacy & contact|隱私與聯絡|プライバシー・お問い合わせ|Privacidad y contacto|Datenschutz & Kontakt|Confidentialité et contact',
    language:'语言|Language|語言|言語|Idioma|Sprache|Langue',
    chooseLanguage:'选择语言|Choose language|選擇語言|言語を選ぶ|Elegir idioma|Sprache wählen|Choisir la langue',
    back:'返回|Back|返回|戻る|Volver|Zurück|Retour',
    nextBuilding:'下一栋|Next building|下一棟|次の建物|Siguiente edificio|Nächstes Gebäude|Bâtiment suivant',
    level:'{n} 级|Level {n}|{n} 級|レベル {n}|Nivel {n}|Stufe {n}|Niveau {n}',
    loading:'载入中|Loading|載入中|読み込み中|Cargando|Wird geladen|Chargement',
    failed:'载入失败|Could not load the game|載入失敗|読み込めませんでした|No se pudo cargar el juego|Spiel konnte nicht geladen werden|Chargement impossible',
    retry:'再试一次|Try again|再試一次|もう一度|Reintentar|Erneut versuchen|Réessayer',
    soundOn:'开启声音|Enable sound|開啟聲音|音を出す|Activar sonido|Ton einschalten|Activer le son',
    soundOff:'关闭声音|Mute sound|關閉聲音|消音する|Silenciar|Stummschalten|Couper le son',
    tap:'轻点楼身|Tap the building|輕點建築|建物をタップ|Toca el edificio|Gebäude antippen|Touchez le bâtiment',
    xp:'升级经验|Level progress|升級經驗|レベル進行度|Progreso de nivel|Stufenfortschritt|Progression du niveau',
    scene:'拆除现场|Demolition yard|拆除現場|解体現場|Zona de demolición|Abrissgelände|Chantier de démolition',
    game:'点击建筑拆除|Tap a building to demolish it|點擊建築進行拆除|建物をタップして解体|Toca el edificio para demolerlo|Gebäude zum Abreißen antippen|Touchez le bâtiment pour le démolir',
    progress:'拆除进度|Demolition progress|拆除進度|解体の進み具合|Progreso de demolición|Abrissfortschritt|Avancement de la démolition',
    bar:'载入进度|Loading progress|載入進度|読み込みの進み具合|Progreso de carga|Ladefortschritt|Progression du chargement',
    awardGroups:'成就分类|Award categories|成就分類|実績の分類|Categorías de logros|Erfolgskategorien|Catégories de succès',
    desk:'游戏导航|Game navigation|遊戲導覽|ゲームメニュー|Navegación del juego|Spielnavigation|Navigation du jeu',
    impactRadius:'破坏半径|Impact radius|破壞半徑|破壊半径|Radio de impacto|Trefferradius|Rayon d’impact',
    wallChips:'单击最多剥落的墙片|Wall fragments per hit, max.|單擊最多剝落的牆片|一撃で剥がせる壁片の上限|Fragmentos de pared por golpe, máx.|Wandstücke pro Treffer, max.|Éclats de mur par coup, au maximum',
    nextStrength:'再得 {n} 经验升一级，能拆开更大一片。|Earn {n} more XP to break a wider section per hit.|再得 {n} 經驗升一級，能拆開更大一片。|あと{n} XPでレベルアップ。より広い範囲を壊せます。|Con {n} EXP más, cada golpe romperá una zona mayor.|Noch {n} EP, dann erfasst jeder Treffer eine größere Fläche.|Encore {n} XP et chaque coup brisera une zone plus large.',
    peakStrength:'破坏力已满，拆楼继续积累经验。|Impact strength is at its peak. Demolition still earns XP.|破壞力已滿，拆樓繼續累積經驗。|破壊力は最大です。解体すると引き続きXPが貯まります。|Potencia al máximo. Demoler sigue dando EXP.|Maximale Schlagkraft erreicht. Jeder Abriss bringt weiterhin EP.|Puissance maximale atteinte. Les démolitions rapportent toujours de l’XP.',
    unlocked:'已达成 {n}|Unlocked {n}|已達成 {n}|達成 {n}|Logros: {n}|Erreicht: {n}|Obtenus : {n}',
    touch:'手感|Materials|手感|素材|Materiales|Materialien|Matériaux',
    families:'建筑|Styles|建築|様式|Estilos|Baustile|Styles',
    landmarks:'地标|Landmarks|地標|名所|Lugares|Wahrzeichen|Monuments',
    fiction:'虚构|Fiction|虛構|空想|Ficción|Fiktion|Fiction',
    cleared:'已拆|Cleared|已拆|解体済み|Demolido|Abgerissen|Démoli',
    undiscovered:'未拆|Undiscovered|未拆|未解体|Pendiente|Offen|À découvrir',
    seed:'建筑种子|Building seed|建築種子|建物のシード|Semilla del edificio|Gebäudecode|Code du bâtiment',
    seedShort:'种子|Seed|種子|シード|Semilla|Code|Code',
    currentSeed:'当前建筑|Current building|目前的建築|現在の建物|Edificio actual|Aktuelles Gebäude|Bâtiment actuel',
    copy:'复制|Copy|複製|コピー|Copiar|Kopieren|Copier',
    copied:'已复制种子|Seed copied|已複製種子|シードをコピーしました|Semilla copiada|Code kopiert|Code copié',
    selectCopy:'已选中，请用系统菜单复制|Code selected. Use your device’s Copy command.|已選取，請用系統選單複製|選択したコードを端末のメニューでコピーしてください|Código seleccionado. Usa la opción Copiar de tu dispositivo.|Code markiert. Über das Gerätemenü kopieren.|Code sélectionné. Utilisez la commande Copier de votre appareil.',
    enterSeed:'重建一栋建筑|Recreate a building|重建一棟建築|シードから建て直す|Recrear un edificio|Gebäude nachbauen|Recréer un bâtiment',
    seedPlaceholder:'输入建筑种子|Enter a building seed|輸入建築種子|シードを入力|Introduce una semilla|Gebäudecode eingeben|Saisir un code',
    recreate:'重建|Recreate|重建|建て直す|Recrear|Nachbauen|Recréer',
    invalidSeed:'找不到这个种子，请检查后再试。|Unknown seed. Check the code and try again.|找不到這個種子，請確認後再試。|シードを確認して、もう一度入力してください。|Semilla desconocida. Revisa el código.|Unbekannter Code. Bitte überprüfe die Eingabe.|Code inconnu. Vérifiez votre saisie.',
    waitSeed:'现场就绪后即可重建|Available when the yard is ready|現場就緒後即可重建|読み込み後に建て直せます|Disponible cuando cargue la obra|Verfügbar, sobald die Baustelle geladen ist|Disponible après le chargement du chantier'
  };
  const strings=Object.fromEntries(Object.entries(rows).map(([key,line])=>[key,line.split('|')]));
  function get(language,key,values={}){
    const text=strings[key][languages.indexOf(language)];
    return text.replace(/\{(\w+)\}/g,(match,token)=>values[token]??match);
  }
  return {languages,get};
})();
