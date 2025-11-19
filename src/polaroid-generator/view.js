import domReady from '@wordpress/dom-ready';

domReady( function () {
    const images = document.querySelectorAll( '.polaroid img' );

    images?.forEach( function (img) {
        let loader = document.createElement('div');
        loader.classList.add('loader');
        img.before(loader);

        img.onload = function () {
            loader.remove();
            img.classList.add('loaded');
        } ;
    });
});