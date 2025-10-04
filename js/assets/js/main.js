$(document).ready(function() {
    const display = $('#display');

    function formatDisplay(value) {
        return value
            .replace(/\*/g, '×')
            .replace(/\//g, '÷');
    }

    $('.buttons').on('click', 'button', function() {
        const action = $(this).data('action');
        const value = $(this).data('value');

        if (action === 'clear') {
            display.val('');
        } else if (action === 'calculate') {
            try {
                const expression = display.val()
                    .replace(/×/g, '*')
                    .replace(/÷/g, '/');
                display.val(formatDisplay(String(eval(expression))));
            } catch (error) {
                display.val('Error');
                setTimeout(() => display.val(''), 1000);
            }
        } else if (action === 'backspace') {
            display.val(display.val().slice(0, -1));
        } else if (value !== undefined) {
            display.val(formatDisplay(display.val() + value));
        }
    });

    $(document).on('keydown', function(e) {
        const key = e.key;
        const validKeys = '0123456789+-*/.()=';
        
        if (validKeys.includes(key)) {
            e.preventDefault();
            const $button = $(`.buttons button[data-value="${key}"]`);
            if ($button.length) {
                $button.click();
            } else if (key === '=') {
                $('.buttons button[data-action="calculate"]').click();
            }
        } else if (key === 'Enter') {
            e.preventDefault();
            $('.buttons button[data-action="calculate"]').click();
        } else if (key === 'Backspace') {
            e.preventDefault();
            $('.buttons button[data-action="backspace"]').click();
        } else if (key === 'Escape') {
            e.preventDefault();
            $('.buttons button[data-action="clear"]').click();
        }
    });
});