$(document).ready(function () {

});

function initModals(openModalBtns) {
    openModalBtns.on('click', function () {
        const $this = $(this);
        const dataTarget = $this.attr('data-target');
        const attributes = $this.data();
        const $modal = $('#' + dataTarget);

        if (dataTarget === 'edit-stores-modal') {
            handleEditStoresModal($this, $modal, attributes);
        } else {
            handleGenericModal($modal, attributes);
        }
    });
}

// Доступ к атрибутам и свойствам
$('#link').attr('href');       // получить атрибут
$('#checkbox').prop('checked'); // получить свойство