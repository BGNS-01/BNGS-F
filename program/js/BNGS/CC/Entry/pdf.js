var myState = {
    pdf: null,
    currentPage: 1,
    zoom: 1
}

pdfjsLib.getDocument('./my_document.pdf').then((pdf) => {

    // more code here

});