
$(document).ready(function () {
    function initDropdown(iconSelector, dropdownSelector) {
        const icon = document.querySelector(iconSelector);
        const dropdown = document.querySelector(dropdownSelector);
    
        if (!icon || !dropdown) return;
    
        icon.addEventListener('click', function (e) {
            e.stopPropagation();
    
            // Закрываем ВСЕ открытые dropdown
            document.querySelectorAll('.basket-info-hide, .cars-info-hide, .add-info-hide')
                .forEach(el => {
                    if (el !== dropdown) {
                        el.classList.remove('show');
                    }
                });
    
            // Переключаем текущий
            dropdown.classList.toggle('show');
        });
    
        dropdown.addEventListener('click', function (e) {
            e.stopPropagation();
        });
    }
    
    // Один общий обработчик закрытия
    document.addEventListener('click', function () {
        document.querySelectorAll('.basket-info-hide, .cars-info-hide, .add-info-hide')
            .forEach(el => el.classList.remove('show'));
    });
    
    // Инициализация всех
    initDropdown('.basket .icon', '.basket-info-hide');
    initDropdown('.cars .icon', '.cars-info-hide');
    initDropdown('.add .icon', '.add-info-hide');

    const formWrap = document.querySelector('.form-wrap');

    if (formWrap) {
      const input = formWrap.querySelector('input[type="text"]');
      const hiddenContent = formWrap.querySelector('.form-hide-content');
    
      // Открытие при вводе
      input.addEventListener('input', function () {
        hiddenContent.classList.toggle('show', this.value.trim().length > 0);
      });
    
      // Закрытие при клике вне блока
      document.addEventListener('click', function (e) {
        if (!formWrap.contains(e.target)) {
          hiddenContent.classList.remove('show');
        }
      });
    }

});
  