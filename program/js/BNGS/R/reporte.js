
switch (user) {
      case user == null:
            window.location.replace('/index.html')
            break;
      default:
            /* Cargando PDF  */
            image2 = document.getElementById('l2')
            var loadfile = document.getElementById('loadFile2').value

            swal({
                  title: 'El Archivo está Cargando',
                  text: 'El Pdf se presentará en unos segundos',
                  icon: `success`,
                  buttons: false,

            })

            /* Get PDF */
            const xhr = new XMLHttpRequest();
            xhr.open("GET", url + '/Pdf/GetPdfs/' + localStorage.getItem('IdPdf'));
            xhr.setRequestHeader("Content-Type", "application/json;charset=UTF-8");
            xhr.send(JSON.stringify(localStorage.getItem('IdPdf')));
            xhr.onload = function (response) {
                  if (this.readyState == 4 && this.status == 200) {
                        image2.src = "data:application/pdf;base64," + xhr.response;
                        swal.close()

                  } else {
                        swal.close()

                  }
            }

            /* Variables */
            var IdLugar = localStorage.getItem('IdLugar')
            var IdPdf = localStorage.getItem('IdPdf')
            var Provincia = document.getElementById('Provincia')
            var Municipio = document.getElementById('Municipio')
            var Sector = document.getElementById('Sector')
            var Estatus = document.getElementById('Estatus')
            var ValorMensura = document.getElementById('ValorMensura')
            var TipoMensura = document.getElementById('TipoMensura')
            var Dc = document.getElementById('Dc')
            var Area = document.getElementById('Area')
            var CostoEstimado = document.getElementById('CostoEstimado')
            var Ocupacion = document.getElementById('Ocupacion')
            var UsoRecomendado = document.getElementById('UsoRecomendado')
            var FechaInicio = document.getElementById('FechaInicio')
            var FechaConclusion = document.getElementById('FechaConclusion')

            Provincia.innerHTML = localStorage.getItem('Provincia')
            Municipio.innerHTML = localStorage.getItem('Municipio')
            Sector.innerHTML = localStorage.getItem('Sector')
            Estatus.innerHTML = localStorage.getItem('Estatus')
            ValorMensura.innerHTML = localStorage.getItem('ValorMensura')
            Dc.innerHTML = localStorage.getItem('Dc')
            TipoMensura.innerHTML = localStorage.getItem("TipoMensura")
            Area.innerHTML = localStorage.getItem('Area')
            CostoEstimado.innerHTML = localStorage.getItem('CostoEstimado')
            Ocupacion.innerHTML = localStorage.getItem('Ocupacion')
            UsoRecomendado.innerHTML = localStorage.getItem('UsoRecomendado')
            FechaInicio.innerHTML = localStorage.getItem('FechaInicio')
            FechaConclusion.innerHTML = localStorage.getItem('FechaConclusion')

            if (localStorage.getItem('Direccion')) {
                  loadfile.src = localStorage.getItem('Direccion');
            }

            var loadFile2 = function (event) {
                  image2.src = URL.createObjectURL(event.target.files[0]);
                  guardarsistema();
            };

            /* Redireccionar a Pagina Lista */
            function salir() {
                  localStorage.removeItem('Provincia')
                  localStorage.removeItem('Municipio')
                  localStorage.removeItem('Sector')
                  localStorage.removeItem('Estatus')
                  localStorage.removeItem('ValorMensura')
                  localStorage.removeItem('TipoMensura')
                  localStorage.removeItem('Dc')
                  localStorage.removeItem('Area')
                  localStorage.removeItem('CostoEstimado')
                  localStorage.removeItem('Ocupacion')
                  localStorage.removeItem('UsoRecomendado')
                  localStorage.removeItem('FechaInicio')
                  localStorage.removeItem('FechaConclusion')
                  localStorage.removeItem('IdPdf')
                  localStorage.removeItem('IdLugar')
                  window.location.replace('lista.html')
            }

            /* Modificar PDF*/
            function guardarsistema() {
                  var input = document.getElementById('loadFile2');
                  console.log(input);
                  var files = input.files;

                  const toBase64 = file => new Promise((resolve, reject) => {
                        const reader = new FileReader();
                        reader.readAsDataURL(file);
                        reader.onload = () => resolve(reader.result);
                        reader.onerror = error => reject(error);
                  });

                  var formData = new FormData();
                  var temp;

                  toBase64(files[0]).then(data => {
                        var that = this;
                        that.temp = data;
                        console.log(that.temp)
                        const ht = new XMLHttpRequest();
                        ht.open("PUT", url + '/Pdf/PutPdf/' + localStorage.getItem('IdPdf'))
                        ht.setRequestHeader('Content-type', 'application/json; charset=utf-8');
                        ht.send(JSON.stringify({
                              IdPdf: localStorage.getItem('IdPdf'),
                              IdLugar: localStorage.getItem('IdLugar'),
                              Nombre: 'PdfId' + localStorage.getItem('IdPdf') + '.pdf',
                              Direccion: '',
                              FileData: that.temp,
                        }));
                        ht.onload = function () {
                              swal({
                                    title: 'Pdf Guardado',
                                    text: 'El Pdf ha sido guardado satisfactoriamente',
                                    icon: `success`,
                                    timer: 5000,
                                    buttons: false,

                              })
                        }

                  });
            }

            /* Generar PDF */
            function generatePDF() {
                  var l2 = document.getElementById('l2');
                  l2.style.display = 'none'

                  var seleccion2 = document.getElementById('seleccion2')
                  seleccion2.style.display = 'none'

                  var descarga = document.getElementById('Descarga')
                  descarga.style.display = 'none'

                  var salir = document.getElementById('Salir')
                  salir.style.display = 'none'

                  window.print();

                  var l2 = document.getElementById('l2');
                  l2.style.display = ''
                  l2.src = l2.src

                  var seleccion2 = document.getElementById('seleccion2')
                  seleccion2.style.display = ''

                  var descarga = document.getElementById('Descarga')
                  descarga.style.display = ''

                  var salir = document.getElementById('Salir')
                  salir.style.display = ''
            }
            break;
}