export const DEFAULT_LANG = 'en'

export const LANGUAGES = [
  { code: 'en', label: 'EN', name: 'English' },
  { code: 'ru', label: 'RU', name: 'Русский' },
  { code: 'uk', label: 'UA', name: 'Українська' },
]

export const translations = {
  en: {
    'app.title': 'Camp Lucky Draw',

    'header.participants': 'Participants',
    'header.remaining': 'Remaining',
    'header.settings': 'Settings',

    'controls.start': 'Start',
    'controls.rolling': 'Drawing…',

    'stage.loadFirst.title': 'Upload photos first',
    'stage.loadFirst.subtitle': 'Open settings and choose the participants\' photos',
    'stage.allWon.title': 'Everyone has already won',
    'stage.allWon.subtitle': 'Reset the winners in settings to start over',
    'stage.ready.title': 'Ready for the draw!',
    'stage.ready.subtitle': 'Press “Start” to pick a winner',

    'participants.title': 'Participants',
    'participants.empty': 'Upload photos first',

    'winner.title': 'Winner!',
    'winner.close': 'Click anywhere to close',
    'winner.closeTitle': 'Click to close',

    'settings.title': 'Settings',
    'settings.close': 'Close',
    'settings.upload': 'Add participant',
    'settings.manage': 'Manage participants',
    'settings.empty': 'List is empty — add a participant.',
    'settings.roll': 'Draw settings',
    'settings.rollHint': 'Configure the reel: speed, animation, duration and the intrigue mode',
    'settings.fullscreen': 'Fullscreen',
    'settings.exitFullscreen': 'Exit fullscreen',
    'settings.reset': 'Reset winners',
    'settings.clear': 'Clear database',
    'settings.language': 'Language',

    'roll.title': 'Draw settings',
    'roll.sound': 'Sound',
    'roll.soundOn': 'On',
    'roll.soundOff': 'Off',
    'roll.speed': 'Speed',
    'roll.speedSlow': 'Slow',
    'roll.speedNormal': 'Normal',
    'roll.speedFast': 'Fast',
    'roll.anim': 'Animation',
    'roll.animSmooth': 'Smooth',
    'roll.animGentle': 'Soft',
    'roll.animSharp': 'Sharp',
    'roll.duration': 'Duration',
    'roll.sec': 's',
    'roll.intrigue': 'Intrigue',
    'roll.intrigueHint':
      'Sometimes a participant who already won appears near the end, and the reel slowly scrolls past them to someone who has not won yet — for extra suspense.',

    'row.actions': 'Actions',
    'row.saveName': 'Save name',
    'row.editName': 'Edit name',
    'row.markWinner': 'Mark as winner',
    'row.returnToGame': 'Return to the game',
    'row.delete': 'Delete participant',

    'confirm.clearAll': 'Delete ALL participants and winners from the database?',
    'confirm.reset': 'Reset all winners?',
  },

  ru: {
    'app.title': 'Розыгрыш лагеря',

    'header.participants': 'Участники',
    'header.remaining': 'Осталось',
    'header.settings': 'Настройки',

    'controls.start': 'Старт',
    'controls.rolling': 'Розыгрыш…',

    'stage.loadFirst.title': 'Сначала загрузите фото',
    'stage.loadFirst.subtitle': 'Откройте настройки и выберите фотографии участников',
    'stage.allWon.title': 'Все уже выиграли',
    'stage.allWon.subtitle': 'Сбросьте победителей в настройках, чтобы начать заново',
    'stage.ready.title': 'Готовы к розыгрышу!',
    'stage.ready.subtitle': 'Нажмите «Старт», чтобы выбрать победителя',

    'participants.title': 'Участники',
    'participants.empty': 'Сначала загрузите фото',

    'winner.title': 'Победитель!',
    'winner.close': 'Нажмите в любом месте, чтобы закрыть',
    'winner.closeTitle': 'Нажмите, чтобы закрыть',

    'settings.title': 'Настройки',
    'settings.close': 'Закрыть',
    'settings.upload': 'Загрузить участника',
    'settings.manage': 'Управление участниками',
    'settings.empty': 'Список пуст — загрузите участника.',
    'settings.roll': 'Настройки розыгрыша',
    'settings.rollHint': 'Настроить ленту: скорость, анимацию, длительность и режим интриги',
    'settings.fullscreen': 'Полный экран',
    'settings.exitFullscreen': 'Выйти из полного экрана',
    'settings.reset': 'Сбросить победителей',
    'settings.clear': 'Очистить базу',
    'settings.language': 'Язык',

    'roll.title': 'Настройки розыгрыша',
    'roll.sound': 'Звук',
    'roll.soundOn': 'Вкл',
    'roll.soundOff': 'Выкл',
    'roll.speed': 'Скорость',
    'roll.speedSlow': 'Медленно',
    'roll.speedNormal': 'Обычно',
    'roll.speedFast': 'Быстро',
    'roll.anim': 'Тип анимации',
    'roll.animSmooth': 'Плавная',
    'roll.animGentle': 'Мягкая',
    'roll.animSharp': 'Резкая',
    'roll.duration': 'Длительность',
    'roll.sec': 'с',
    'roll.intrigue': 'Интрига',
    'roll.intrigueHint':
      'Иногда уже выигравший участник появляется ближе к концу, и лента медленно пролистывает через него к ребёнку, который ещё не побеждал — для большего напряжения.',

    'row.actions': 'Действия',
    'row.saveName': 'Сохранить имя',
    'row.editName': 'Изменить имя',
    'row.markWinner': 'Отметить победителем',
    'row.returnToGame': 'Вернуть в игру',
    'row.delete': 'Удалить участника',

    'confirm.clearAll': 'Удалить ВСЕХ участников и победителей из базы?',
    'confirm.reset': 'Сбросить всех победителей?',
  },

  uk: {
    'app.title': 'Розіграш табору',

    'header.participants': 'Учасники',
    'header.remaining': 'Залишилось',
    'header.settings': 'Налаштування',

    'controls.start': 'Старт',
    'controls.rolling': 'Розіграш…',

    'stage.loadFirst.title': 'Спочатку завантажте фото',
    'stage.loadFirst.subtitle': 'Відкрийте налаштування та виберіть фото дітей',
    'stage.allWon.title': 'Усі вже виграли',
    'stage.allWon.subtitle': 'Скиньте переможців у налаштуваннях, щоб почати знову',
    'stage.ready.title': 'Готові до розіграшу!',
    'stage.ready.subtitle': 'Натисніть «Старт», щоб обрати переможця',

    'participants.title': 'Учасники',
    'participants.empty': 'Спочатку завантажте фото',

    'winner.title': 'Переможець!',
    'winner.close': 'Натисніть будь-де, щоб закрити',
    'winner.closeTitle': 'Натисніть, щоб закрити',

    'settings.title': 'Налаштування',
    'settings.close': 'Закрити',
    'settings.upload': 'Завантажити учасника',
    'settings.manage': 'Керування учасниками',
    'settings.empty': 'Список порожній — завантажте учасника.',
    'settings.roll': 'Налаштування розіграшу',
    'settings.rollHint': 'Налаштувати стрічку: швидкість, анімацію, тривалість і режим інтриги',
    'settings.fullscreen': 'Повний екран',
    'settings.exitFullscreen': 'Вийти з повного екрана',
    'settings.reset': 'Скинути переможців',
    'settings.clear': 'Очистити базу',
    'settings.language': 'Мова',

    'roll.title': 'Налаштування розіграшу',
    'roll.sound': 'Звук',
    'roll.soundOn': 'Увімк',
    'roll.soundOff': 'Вимк',
    'roll.speed': 'Швидкість',
    'roll.speedSlow': 'Повільно',
    'roll.speedNormal': 'Звичайно',
    'roll.speedFast': 'Швидко',
    'roll.anim': 'Тип анімації',
    'roll.animSmooth': 'Плавна',
    'roll.animGentle': "М'яка",
    'roll.animSharp': 'Різка',
    'roll.duration': 'Тривалість',
    'roll.sec': 'с',
    'roll.intrigue': 'Інтрига',
    'roll.intrigueHint':
      'Іноді вже переможець з’являється ближче до кінця, і стрічка повільно прокручує через нього до учасника, який ще не вигравав — для більшої напруги.',

    'row.actions': 'Дії',
    'row.saveName': "Зберегти ім'я",
    'row.editName': "Змінити ім'я",
    'row.markWinner': 'Позначити переможцем',
    'row.returnToGame': 'Повернути в гру',
    'row.delete': 'Видалити учасника',

    'confirm.clearAll': 'Видалити УСІХ учасників і переможців з бази?',
    'confirm.reset': 'Скинути всіх переможців?',
  },
}
