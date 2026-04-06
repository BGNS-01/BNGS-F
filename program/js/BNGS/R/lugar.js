switch (user) {
    case user == null:
        window.location.replace('/index.html')
        break;

    default:

        security()

        /* Variables */
        var Obligacion = document.getElementsByClassName('Obligacion')
        var conHi = document.getElementById('conHi')
        var OrigenDerecho = document.getElementById('OrigenDerecho')

        lugar = document.getElementById('lugar');
        lugar.style.display = '';

        mensura = document.getElementById('mensura');
        mensura.style.display = 'none';

        derecho = document.getElementById('derecho');
        derecho.style.display = 'none';

        reporte = document.getElementById('reporte');
        reporte.style.display = 'none';

        image = document.getElementById('output')
        image2 = document.getElementById('l2')

        var input = document.getElementById('loadFile2')

        /* Tipo de Mensura*/
        function TipoMensura() {
            var Mensura = document.getElementById("Mensura").value
            var ValorMensura = document.getElementById("ValorMensura");
            var MensuraTitle = document.getElementById("MensuraTitle")
            if (Mensura == "Parcela") {
                ValorMensura.type = 'text'
                document.getElementById("Dc").value = ""
                document.getElementById("Dc").readOnly = false
                document.getElementById('Matricula').style.display = 'none'
                document.getElementById('NumTitulo').style.display = ''
                document.getElementById('DateTitulo').style.display = ''
                document.getElementById('labelTitulo').style.display = ''
                document.getElementById('labelMatricula').style.display = 'none'
                document.getElementById('labelFecha').style.display = ''
                MensuraTitle.innerHTML = `Número de ${Mensura}`

            }
            else if (Mensura == "Manzana") {
                ValorMensura.type = 'text'
                document.getElementById("Dc").value = "01"

                document.getElementById('Matricula').style.display = 'none'
                document.getElementById('NumTitulo').style.display = ''
                document.getElementById('DateTitulo').style.display = ''
                document.getElementById('labelTitulo').style.display = ''
                document.getElementById('labelMatricula').style.display = 'none'
                document.getElementById('labelFecha').style.display = ''
                MensuraTitle.innerHTML = `Número de ${Mensura}`
            }
            else if (Mensura == "Porcion") {
                ValorMensura.type = 'text'
                document.getElementById("Dc").value = ""
                document.getElementById("Dc").readOnly = false
                document.getElementById('Matricula').style.display = 'none'
                document.getElementById('NumTitulo').style.display = ''
                document.getElementById('DateTitulo').style.display = ''
                document.getElementById('labelMatricula').style.display = 'none'
                document.getElementById('labelTitulo').style.display = ''
                document.getElementById('labelFecha').style.display = ''
                MensuraTitle.innerHTML = `Número de ${Mensura}`
            }
            else if (Mensura == "Posicional") {
                ValorMensura.type = 'number'
                document.getElementById("Dc").value = ""
                document.getElementById("Dc").readOnly = false
                document.getElementById('Matricula').style.display = ''
                document.getElementById('NumTitulo').style.display = 'none'
                document.getElementById('DateTitulo').style.display = 'none'
                document.getElementById('labelTitulo').style.display = 'none'
                document.getElementById('labelMatricula').style.display = ''
                document.getElementById('labelFecha').style.display = 'none'
                MensuraTitle.innerHTML = `Número de ${Mensura}`
            }
            else if (Mensura == "") {
                document.getElementById('Matricula').style.display = 'none'
                document.getElementById('NumTitulo').style.display = ''
                document.getElementById('DateTitulo').style.display = ''
                document.getElementById('labelTitulo').style.display = ''
                document.getElementById('labelMatricula').style.display = 'none'
                document.getElementById('labelFecha').style.display = ''
                document.getElementById("Dc").readOnly = false
                document.getElementById("Dc").value = ""
            }
        }

        /* Documento PDF */
        var loadFile2 = function (event) {
            image2.src = URL.createObjectURL(event.target.files[0]);
        };

        /* Api Provincias y Municipios */
        $(document).ready(function () {
            var lookup = {
                '': [
                    'Seleccione la Provincia'
                ],
                'Santo Domingo': [
                    'Seleccione un Municipio',
                    'Santo Domingo Este',
                    'Boca Chica',
                    'Los Alcarizos',
                    'Pedro Brand',
                    'San Antonio de La Guerra',
                    'Santo Domingo Norte',
                    'Santo Domingo Oeste'],

                'Distrito Nacional': [
                    'Seleccione un Municipio',
                    'Distrito Nacional'],

                'Santiago': [
                    'Seleccione un Municipio',
                    'Santiago',
                    'Bisono',
                    'Janico',
                    'Licey al Medio',
                    'Puñal',
                    'Sabana Iglesia',
                    'San Jose de las Matas',
                    'Tamobil',
                    'Villa Gonzalez'],

                'San Cristobal': [
                    'Seleccione un Municipio',
                    'San Cristobal',
                    'Bajos de Haina',
                    'Cambita Garabito',
                    'Los Cacaos',
                    'Sabana Grande de Palenque',
                    'San Gregorio de Nigua',
                    'Villa Altagracia',
                    'Yaguate'],

                'La Vega': [
                    'Seleccione un Municipio',
                    'La Concepcion de La Vega',
                    'Constanza',
                    'Jarabacoa',
                    'Jima Abajo'],

                'Puerto Plata': [
                    'Seleccione un Municipio',
                    'Puerto Plata',
                    'Altania',
                    'Guananico',
                    'Imbert',
                    'Los Hidalgos',
                    'Luperon',
                    'Sosua',
                    'Villa Isabela',
                    'Villa Montellano'],

                'Puerto Plata': [
                    'Seleccione un Municipio',
                    'Puerto Plata',
                    'Altania',
                    'Guananico',
                    'Imbert',
                    'Los Hidalgos',
                    'Luperon',
                    'Sosua',
                    'Villa Isabela',
                    'Villa Montellano'],

                'Samana': [
                    'Seleccione un Municipio',
                    'Samana',
                    'Las Terrenas',
                    'Sanchez'],

                'San Jose de Ocoa': [
                    'Seleccione un Municipio',
                    'San Jose de Ocoa',
                    'Rancho Arriba',
                    'Sabana Larga'],

                'San Juan': [
                    'Seleccione un Municipio',
                    'San Juan de La Maguana',
                    'Bohechio',
                    'El Cercado',
                    'Juan de Herrera',
                    'Las Matas de Farfan',
                    'Vallejuelo'],

                'San Pedro de Macoris': [
                    'Seleccione un Municipio',
                    'San Pedro de Macoris',
                    'Consuelo',
                    'Guayacanes',
                    'Quisqueya',
                    'Ramon Santana',
                    'San Jose de los Llanos'],

                'Sanchez Ramirez': [
                    'Seleccione un Municipio',
                    'Cotui',
                    'Cevicos',
                    'Fantino',
                    'La Mata'],

                'Peravia': [
                    'Seleccione un Municipio',
                    'Bani',
                    'Nizao'],

                'Pedernales': [
                    'Seleccione un Municipio',
                    'Pedernales',
                    'Oviedo'],

                'Monte Plata': [
                    'Seleccione un Municipio',
                    'Monte Plata',
                    'Bayaguana',
                    'Peralvillo',
                    'Sabana Grande de Boya',
                    'Yamasa'],

                'Monte Cristi': [
                    'Seleccione un Municipio',
                    'Montecristi',
                    'Castañuela',
                    'Guayubin',
                    'Las Matas de Santa Cruz',
                    'Pepillo Salcedo',
                    'Villa Vasquez'],

                'Monseñor Nouel': [
                    'Seleccione un Municipio',
                    'Bonao',
                    'Maimon',
                    'Piedra Blanca'],

                'Maria Trinidad Sanchez': [
                    'Seleccione un Municipio',
                    'Nagua',
                    'Cabrera',
                    'El Factor',
                    'Rio San Juan'],

                'La Romana': [
                    'Seleccione un Municipio',
                    'La Romana',
                    'Guaymate',
                    'Villa Hermosa'],

                'La Altagracia': [
                    'Seleccione un Municipio',
                    'Higuey',
                    'San Rafael del Yuma'],

                'Azua': [
                    'Seleccione un Municipio',
                    'Azua de Compostela',
                    'Estebania',
                    'Guayabal',
                    'Las Charchas',
                    'Las Yayas De Viajama',
                    'Padre Las Casas',
                    'Peralta',
                    'Pueblo Viejo',
                    'Sabana Yegua',
                    'Tabara Arri'],

                'Bahoruco': [
                    'Seleccione un Municipio',
                    'Neiba',
                    'Galvan',
                    'Los Rios',
                    'Tamayo',
                    'Villa Jaragua'],

                'Barahona': [
                    'Seleccione un Municipio',
                    'Barahona',
                    'Cabral',
                    'El Peñon',
                    'Enriquillo',
                    'Fundacion',
                    'Jaquimeyes',
                    'La Cienaga',
                    'Las Salinas',
                    'Paraiso',
                    'Polo',
                    'Vicente Noble'],

                'Dajabon': [
                    'Seleccione un Municipio',
                    'Dajabon',
                    'El Pino',
                    'Loma de Cabrea',
                    'Partido',
                    'Restauracion'],

                'Duarte': [
                    'Seleccione un Municipio',
                    'San Francisco de Macoris',
                    'Arenoso',
                    'Castillo',
                    'Eugenio Maria de Hostos',
                    'Las Guaranas',
                    'Pimentel',
                    'Villa Riva'],

                'El Seibo': [
                    'Seleccione un Municipio',
                    'El Seibo',
                    'Miches'],

                'Elias Piña': [
                    'Seleccione un Municipio',
                    'Comendador',
                    'Banica',
                    'El Llano',
                    'Hondo Valle',
                    'Juan Santiago',
                    'Pedro Santana'],

                'Espaillat': [
                    'Seleccione un Municipio',
                    'Moca',
                    'Cayetano Germosen',
                    'Gaspar Hernandez',
                    'Jamao del Norte'],

                'Hato Mayor': [
                    'Seleccione un Municipio',
                    'Hato Mayor del Rey',
                    'El Valle',
                    'Sabana de la Mar'],

                'Hermanas Mirabal': [
                    'Seleccione un Municipio',
                    'Salcedo',
                    'Tenares',
                    'Villa Tapia'],

                'Independencia': [
                    'Seleccione un Municipio',
                    'Jimani',
                    'Cristobal',
                    'Duverge',
                    'La Descubierta',
                    'Mella',
                    'Postrer Rio'],

                'Santiago Rodriguez': [
                    'Seleccione un Municipio',
                    'San Ignacio de Sabaneta',
                    'Los Almacigos',
                    'Moncion'],

                'Valverde': [
                    'Seleccione un Municipio',
                    'Mao',
                    'Esperanza',
                    'Laguna Salada'],
            };

            $('#Provincia').on('changed.bs.select', function () {
                //Selecciona el valor de Provincia
                var selectValue = $(this).val();
                // Limpiando los valores de Municipio
                $('#Municipio').empty();
                for (i = 0; i < lookup[selectValue].length; i++) {
                    $('#Municipio').append($("<option value='" + lookup[selectValue][i] + "'>" + lookup[selectValue][i] + "</option>"))
                }
                //Actualiza los datos del Id Municipio
                $('#Municipio').selectpicker('refresh');
            });

        });

        /* Dirige a la Seccion Lugar */
        function atrasLugar() {
            lugar = document.getElementById('lugar');
            lugar.style.display = '';

            mensura = document.getElementById('mensura');
            mensura.style.display = 'none';

            derecho = document.getElementById('derecho');
            derecho.style.display = 'none';

        }

        /* Dirige a la Seccion Mensura */
        function atrasMensura() {
            lugar = document.getElementById('lugar');
            lugar.style.display = 'none';

            mensura = document.getElementById('mensura');
            mensura.style.display = '';

            derecho = document.getElementById('derecho');
            derecho.style.display = 'none';

            reporte = document.getElementById('reporte');
            reporte.style.display = 'none';

        }

        /* Dirige a la Sección Derecho */
        function atrasDerecho() {
            lugar = document.getElementById('lugar');
            lugar.style.display = 'none';

            mensura = document.getElementById('mensura');
            mensura.style.display = 'none';

            derecho = document.getElementById('derecho');
            derecho.style.display = '';

            reporte = document.getElementById('reporte');
            reporte.style.display = 'none';
        }

        /* Gestiona los valores de la Seccion Lugar */
        function crearLugar() {
            if (!document.getElementById('Provincia').value || !document.getElementById('Municipio').value || !document.getElementById('Sector').value || !document.getElementById('Estado').value) {
                Obligacion[0].hidden = false
                Obligacion[1].hidden = false
                Obligacion[2].hidden = false
                Obligacion[3].hidden = false
                Obligacion[4].hidden = false
                Obligacion[5].hidden = false
                Obligacion[6].hidden = false
                Obligacion[7].hidden = false
                Obligacion[8].hidden = false
            }
            else {
                Obligacion[0].hidden = true
                Obligacion[1].hidden = true
                Obligacion[2].hidden = true
                Obligacion[3].hidden = true
                Obligacion[4].hidden = true
                Obligacion[5].hidden = true
                Obligacion[6].hidden = true
                Obligacion[7].hidden = true
                Obligacion[8].hidden = true

                document.getElementById('Area').value = document.getElementById('Mst2Terr').value

                lugar = document.getElementById('lugar');
                lugar.style.display = 'none';

                mensura = document.getElementById('mensura');
                mensura.style.display = '';

                derecho = document.getElementById('derecho');
                derecho.style.display = 'none';

                reporte = document.getElementById('reporte');
                reporte.style.display = 'none';

            }
        }

        /* Gestiona los valores de la Seccion Mensura */
        function crearMensura() {
            if (!document.getElementById('Mensura').value || !document.getElementById('ValorMensura').value) {
                Obligacion[0].hidden = false
                Obligacion[1].hidden = false
                Obligacion[2].hidden = false
                Obligacion[3].hidden = false
                Obligacion[4].hidden = false
                Obligacion[5].hidden = false
                Obligacion[6].hidden = false
                Obligacion[7].hidden = false
                Obligacion[8].hidden = false
            }
            else {
                Obligacion[0].hidden = true
                Obligacion[1].hidden = true
                Obligacion[2].hidden = true
                Obligacion[3].hidden = true
                Obligacion[4].hidden = true
                Obligacion[5].hidden = true
                Obligacion[6].hidden = true
                Obligacion[7].hidden = true
                Obligacion[8].hidden = true

                lugar = document.getElementById('lugar');
                lugar.style.display = 'none';

                mensura = document.getElementById('mensura');
                mensura.style.display = 'none';

                derecho = document.getElementById('derecho');
                derecho.style.display = '';

                reporte = document.getElementById('reporte');
                reporte.style.display = 'none';
            }
        }

        /* Gestiona los valores de la Seccion Derecho */
        function crearDerecho() {
            if (!document.getElementById("OrigenDerecho").value || !document.getElementById("Estatus").value || !document.getElementById("Ocupacion").value) {
                Obligacion[0].hidden = false
                Obligacion[1].hidden = false
                Obligacion[2].hidden = false
                Obligacion[3].hidden = false
                Obligacion[4].hidden = false
                Obligacion[5].hidden = false
                Obligacion[6].hidden = false
                Obligacion[7].hidden = false
                Obligacion[8].hidden = false
            }
            else {
                Obligacion[0].hidden = true
                Obligacion[1].hidden = true
                Obligacion[2].hidden = true
                Obligacion[3].hidden = true
                Obligacion[4].hidden = true
                Obligacion[5].hidden = true
                Obligacion[6].hidden = true
                Obligacion[7].hidden = true
                Obligacion[8].hidden = true


                lugar = document.getElementById('lugar');
                lugar.style.display = 'none';

                mensura = document.getElementById('mensura');
                mensura.style.display = 'none';

                derecho = document.getElementById('derecho');
                derecho.style.display = 'none';

                reporte = document.getElementById('reporte');
                reporte.style.display = '';

                var Provincia = document.getElementById('Provincia').value
                var Municipio = document.getElementById('Municipio').value;
                var Sector = document.getElementById("Sector").value;
                var ValorMensura = document.getElementById("ValorMensura").value;
                var Dc = + document.getElementById("Dc").value;
                var Area = document.getElementById("Area").value;
                var CostoEstimado = document.getElementById('CostoEstimado').value;
                var Estatus = document.getElementById("Estatus").value;
                var Ocupacion = document.getElementById("Ocupacion").value;
                var UsoRecomendado = document.getElementById("UsoRecomendado").value;
                var FechaInicio = document.getElementById("FechaInicio").value;
                var FechaConclusion = document.getElementById("FechaConclusion").value;
                var TipoMensura = document.getElementById("TipoMensura");
                var Mensura = document.getElementById("Mensura").value

                var ResultadoTipoMensura = document.getElementById("ResultadoTipoMensura")
                ResultadoTipoMensura.innerHTML = Mensura

                var ResultadoProvincia = document.getElementById("ResultadoProvincia")
                ResultadoProvincia.innerHTML = Provincia

                var RecultadoMunicipio = document.getElementById("ResultadoMunicipio")
                RecultadoMunicipio.innerHTML = Municipio

                var ResultadoSector = document.getElementById("ResultadoSector")
                ResultadoSector.innerHTML = Sector

                var ResultadoEstatus = document.getElementById("ResultadoEstatus")
                ResultadoEstatus.innerHTML = Estatus

                var ResultadoValorMensura = document.getElementById("ResultadoValorMensura")
                ResultadoValorMensura.innerHTML = ValorMensura

                var ResultadoDc = document.getElementById("ResultadoDc")
                ResultadoDc.innerHTML = Dc

                var ResultadoArea = document.getElementById("ResultadoArea")
                ResultadoArea.innerHTML = Area

                var ResultadoCosto = document.getElementById("ResultadoCostoEstimado")
                ResultadoCosto.innerHTML = CostoEstimado

                var ResultadoOcupacion = document.getElementById("ResultadoOcupacion")
                ResultadoOcupacion.innerHTML = Ocupacion

                var ResultadpUsoRecomendado = document.getElementById("ResultadoUsoRecomendado")
                ResultadpUsoRecomendado.innerHTML = UsoRecomendado

                var ResultadoFechaInicio = document.getElementById("ResultadoFechaInicio")
                ResultadoFechaInicio.innerHTML = FechaInicio

                var ResultadoFechaConclusion = document.getElementById("ResultadoFechaConclusion")
                ResultadoFechaConclusion.innerHTML = FechaConclusion
            }
        }

        /* Guardar Formulario */
        function guardar() {

            //Valor Falso 
            var isMobile = false;

            //Confimarción del Dispositivo
            if (/(android|bb\d+|meego).+mobile|avantgo|bada\/|blackberry|blazer|compal|elaine|fennec|hiptop|iemobile|ip(hone|od)|ipad|iris|kindle|Android|Silk|lge |maemo|midp|mmp|netfront|opera m(ob|in)i|palm( os)?|phone|p(ixi|re)\/|plucker|pocket|psp|series(4|6)0|symbian|treo|up\.(browser|link)|vodafone|wap|windows (ce|phone)|xda|xiino/i.test(navigator.userAgent)
                || /1207|6310|6590|3gso|4thp|50[1-6]i|770s|802s|a wa|abac|ac(er|oo|s\-)|ai(ko|rn)|al(av|ca|co)|amoi|an(ex|ny|yw)|aptu|ar(ch|go)|as(te|us)|attw|au(di|\-m|r |s )|avan|be(ck|ll|nq)|bi(lb|rd)|bl(ac|az)|br(e|v)w|bumb|bw\-(n|u)|c55\/|capi|ccwa|cdm\-|cell|chtm|cldc|cmd\-|co(mp|nd)|craw|da(it|ll|ng)|dbte|dc\-s|devi|dica|dmob|do(c|p)o|ds(12|\-d)|el(49|ai)|em(l2|ul)|er(ic|k0)|esl8|ez([4-7]0|os|wa|ze)|fetc|fly(\-|_)|g1 u|g560|gene|gf\-5|g\-mo|go(\.w|od)|gr(ad|un)|haie|hcit|hd\-(m|p|t)|hei\-|hi(pt|ta)|hp( i|ip)|hs\-c|ht(c(\-| |_|a|g|p|s|t)|tp)|hu(aw|tc)|i\-(20|go|ma)|i230|iac( |\-|\/)|ibro|idea|ig01|ikom|im1k|inno|ipaq|iris|ja(t|v)a|jbro|jemu|jigs|kddi|keji|kgt( |\/)|klon|kpt |kwc\-|kyo(c|k)|le(no|xi)|lg( g|\/(k|l|u)|50|54|\-[a-w])|libw|lynx|m1\-w|m3ga|m50\/|ma(te|ui|xo)|mc(01|21|ca)|m\-cr|me(rc|ri)|mi(o8|oa|ts)|mmef|mo(01|02|bi|de|do|t(\-| |o|v)|zz)|mt(50|p1|v )|mwbp|mywa|n10[0-2]|n20[2-3]|n30(0|2)|n50(0|2|5)|n7(0(0|1)|10)|ne((c|m)\-|on|tf|wf|wg|wt)|nok(6|i)|nzph|o2im|op(ti|wv)|oran|owg1|p800|pan(a|d|t)|pdxg|pg(13|\-([1-8]|c))|phil|pire|pl(ay|uc)|pn\-2|po(ck|rt|se)|prox|psio|pt\-g|qa\-a|qc(07|12|21|32|60|\-[2-7]|i\-)|qtek|r380|r600|raks|rim9|ro(ve|zo)|s55\/|sa(ge|ma|mm|ms|ny|va)|sc(01|h\-|oo|p\-)|sdk\/|se(c(\-|0|1)|47|mc|nd|ri)|sgh\-|shar|sie(\-|m)|sk\-0|sl(45|id)|sm(al|ar|b3|it|t5)|so(ft|ny)|sp(01|h\-|v\-|v )|sy(01|mb)|t2(18|50)|t6(00|10|18)|ta(gt|lk)|tcl\-|tdg\-|tel(i|m)|tim\-|t\-mo|to(pl|sh)|ts(70|m\-|m3|m5)|tx\-9|up(\.b|g1|si)|utst|v400|v750|veri|vi(rg|te)|vk(40|5[0-3]|\-v)|vm40|voda|vulc|vx(52|53|60|61|70|80|81|83|85|98)|w3c(\-| )|webc|whit|wi(g |nc|nw)|wmlb|wonu|x700|yas\-|your|zeto|zte\-/i.test(navigator.userAgent.substr(0, 4))) isMobile = true;

            /*Información de Lugar*/
            var Provincia = document.getElementById("Provincia").value;
            var Municipio = document.getElementById('Municipio').value;
            var Seccion = document.getElementById("Seccion").value;
            var Barrio = document.getElementById("Barrio").value;
            var Paraje = document.getElementById("Paraje").value;
            var Sector = document.getElementById("Sector").value;
            var Estado = document.getElementById("Estado").value;
            var IdUsuarioCreaL = localStorage.getItem('User');
            var FechaCreaL = new Date().toLocaleString()
            var IdUsuarioModificaL = 'No ha sido Modificado';
            var FechaModificaL = 'No ha sido Modificado';
            if (isMobile == false) {
                var EquipoL = 'Computadora'
            } else {
                var EquipoL = 'Mobile'
            }

            /*Información de Terreno*/
            var Terreno1;
            var Mst2Terr = + document.getElementById("Mst2Terr").value;
            if (Mst2Terr) {
                Terreno1 = 'Si'
            } else {
                Terreno1 = 'No'
            }
            var IdUsuarioCreaT = localStorage.getItem('User');
            var FechaCreaT = new Date().toLocaleString()
            var IdUsuarioModificaT = 'No ha sido Modificado';
            var FechaModificaT = 'No ha sido Modificado';
            var EquipoT = EquipoL;

            /*Información de Edificación*/
            var Edificacion1;
            var TipoEdificacion = document.getElementById("TipoEdificacion").value;
            var Mst2Edi = + document.getElementById("Mst2Edi").value;
            if (TipoEdificacion) {
                Edificacion1 = 'Si'
            } else {
                Edificacion1 = 'No'
            }
            var IdUsuarioCreaE = localStorage.getItem('User');
            var FechaCreaE = new Date().toLocaleString()
            var IdUsuarioModificaE = 'No ha sido Modificado';
            var FechaModificaE = 'No ha sido Modificado';
            var EquipoE = EquipoT;

            /* Informacion de Mensura */
            var TipoMensura = document.getElementById("Mensura").value
            var ValorMensura = document.getElementById("ValorMensura").value

            var Dc = + document.getElementById("Dc").value;

            var UnidadNum = + document.getElementById("UnidadNum").value;
            var TipoUnidad = document.getElementById("TipoUnidad").value;
            var Unidad = UnidadNum + ' ' + TipoUnidad;

            var Area = document.getElementById("Area").value;

            var Solar = document.getElementById("Solar").value;

            var CostoEstimado = document.getElementById('CostoEstimado').value;
            var Matricula = + document.getElementById('Matricula').value;

            var IdUsuarioCreaM = localStorage.getItem('User');
            var FechaCreaM = new Date().toLocaleString();
            var IdUsuarioModificaM = 'No ha sido Modificado';
            var FechaModificaM = new Date().toLocaleString();
            if (isMobile == false) {
                var EquipoM = 'Computadora'
            } else {
                var EquipoM = 'Mobile'
            }

            /*Información de Coordenadas */
            var X = + document.getElementById("X").value
            var Y = + document.getElementById("Y").value

            //Adquiere los valores de Derecho
            var OrigenDerecho = document.getElementById("OrigenDerecho").value;
            var Estatus = document.getElementById("Estatus").value;
            var NumTitulo = + document.getElementById("NumTitulo").value;
            var Contrato = document.getElementById('Contrato').value
            var DateTitulo = document.getElementById("DateTitulo").value;
            DateTitulo.toLocaleString();
            var IdUsuarioCreaD = localStorage.getItem('User');
            var FechaCreaD = new Date().toLocaleString();
            var IdUsuarioModificaD = 'No ha sido Modificado';
            var FechaModificaD = 'No ha sido Modificado';
            if (isMobile == false) {
                var EquipoD = 'Computadora'
            } else {
                var EquipoD = 'Mobile'
            }

            // Adquiere los valores de Situación
            var AreaSituacion = document.querySelector('input[name="optradio"]:checked').value;
            var Ocupacion = document.getElementById("Ocupacion").value;
            var Reporte = document.querySelector('input[name="reporte"]:checked').value;
            var Comentarios = document.getElementById("Comentario").value;
            var UsoRecomendado = document.getElementById("UsoRecomendado").value;
            var FechaInicio = document.getElementById("FechaInicio").value;
            var FechaConclusion = document.getElementById("FechaConclusion").value;
            var IdUsuarioCreaS = localStorage.getItem('User');
            var FechaCreaS = new Date().toLocaleString();
            var IdUsuarioModificaS = 'No ha sido Modificado';
            var FechaModificaS = 'No ha sido Modificado';
            if (isMobile == false) {
                var EquipoS = 'Computadora'
            } else {
                var EquipoS = 'Mobile'
            }


            const loading = document.getElementById("loading");
            loading.innerHTML = "<center><img src='./images/Loading_2.gif'/ width= '50%'></center>";

            //Post de Tabla Lugar

            const xhr = new XMLHttpRequest();
            xhr.open("POST", url + '/Lugars')
            xhr.setRequestHeader('Content-type', 'application/json; charset=utf-8');
            xhr.send(JSON.stringify({
                Provincia: Provincia,
                Municipio: Municipio,
                Seccion: Seccion,
                Barrio: Barrio,
                Paraje: Paraje,
                Sector: Sector,
                Estado: Estado,
                IdUsuarioCreaL: IdUsuarioCreaL,
                FechaCreaL: FechaCreaL,
                IdUsuarioModificaL: IdUsuarioModificaL,
                FechaModificaL: FechaModificaL,
                EquipoL: EquipoL
            }));
            xhr.onload = function () {
                debugger
                var files = input.files;
                if (!files) {
                    const toBase64 = file => new Promise((resolve, reject) => {
                        const reader = new FileReader();
                        reader.readAsDataURL(file);
                        reader.onload = () => resolve(reader.result);
                        reader.onerror = error => reject(error);
                    });

                    var formData = new FormData();
                    var temp;
                    // var file = document.querySelector('#files > input[type="file"]').files[0];
                    toBase64(files[0]).then(data => {
                        var that = this;
                        that.temp = data;

                        // console.log( that.temp );
                        formData.append('nombre', 'PdfId');
                        formData.append('direccion', '');
                        formData.append('fileData', that.temp);

                        debugger
                        $.ajax({
                            url: `${url}/Pdf/PostPdf`,
                            type: "POST",
                            data: formData,
                            contentType: false,
                            processData: false,
                            error: function () {
                                const xhr = new XMLHttpRequest();
                                xhr.open("POST", `${url}/Coordenadas`)
                                xhr.setRequestHeader('Content-type', 'application/json; charset=utf-8')
                                xhr.send(JSON.stringify({
                                    //Post de Coordenadas
                                    X: X,
                                    Y: Y
                                }));
                                xhr.onload = function () {
                                    const xhr = new XMLHttpRequest();
                                    xhr.open("POST", `${url}/Auditoria`)
                                    xhr.setRequestHeader('Content-type', 'application/json; charset=utf-8')
                                    xhr.send(JSON.stringify({
                                        FechaCrea: new Date().toLocaleString(),
                                        FechaModifica: IdUsuarioModificaL,
                                        Equipo: EquipoL,
                                        UsuarioCrea: IdUsuarioCreaL,
                                        UsuarioModifica: IdUsuarioModificaL,
                                        Provincia: Provincia,
                                        Municipio: Municipio,
                                        Seccion: Seccion,
                                        Barrio: Barrio,
                                        Paraje: Paraje,
                                        Sector: Sector,
                                        Edificacion: Edificacion1,
                                        TipoEdificacion: TipoEdificacion,
                                        Mst2Edi: Mst2Edi,
                                        Terreno: Terreno1,
                                        Mst2: Mst2Terr,
                                        Estado: Estado,
                                        TipoMensura: TipoMensura,
                                        ValorMensura: ValorMensura,
                                        Matricula: Matricula,
                                        Dc: Dc.toString(),
                                        UnidadNum: +UnidadNum,
                                        TipoUnidad: TipoUnidad,
                                        Unidad: Unidad,
                                        AreaMensura: Area,
                                        Solar: Solar,
                                        CostoEstimado: CostoEstimado,
                                        OrigenDerecho: OrigenDerecho,
                                        Estatus: Estatus,
                                        NumTitulo: NumTitulo,
                                        DateTitulo: DateTitulo,
                                        Area: AreaSituacion,
                                        Ocupacion: Ocupacion,
                                        Reporte: Reporte,
                                        Comentarios: Comentarios,
                                        UsoRecomendado: UsoRecomendado,
                                        Estado: Estado,
                                        FechaInicio: FechaInicio,
                                        FechaConclusion: FechaConclusion,
                                        X: X,
                                        Y: Y
                                    }));
                                    xhr.onload = function () {
                                        const ht = new XMLHttpRequest();
                                        ht.open("POST", url + '/Edificacions')
                                        ht.setRequestHeader('Content-type', 'application/json; charset=utf-8');
                                        ht.send(JSON.stringify({
                                            Edificacion1: Edificacion1,
                                            TipoEdificacion: TipoEdificacion,
                                            Mst2: Mst2Edi,
                                            Estado: Estado,
                                            IdUsuarioCreaE: IdUsuarioCreaE,
                                            FechaCreaE: FechaCreaE,
                                            IdUsuarioModificaE: IdUsuarioModificaE,
                                            FechaModificaE: FechaModificaE,
                                            EquipoE: EquipoE
                                        }));
                                        ht.onload = function () {
                                            //Post de Tabla Terreno
                                            const ht2 = new XMLHttpRequest();
                                            ht2.open("POST", url + '/Terrenoes')
                                            ht2.setRequestHeader('Content-type', 'application/json; charset=utf-8');
                                            ht2.send(JSON.stringify({
                                                Terreno1: Terreno1,
                                                Mst2: Mst2Terr,
                                                Estado: Estado,
                                                IdUsuarioCreaT: IdUsuarioCreaT,
                                                FechaCreaT: FechaCreaT,
                                                IdUsuarioModificaT: IdUsuarioModificaT,
                                                FechaModificaT: FechaModificaT,
                                                EquipoT: EquipoT
                                            }));
                                            ht2.onload = function () {
                                                debugger
                                                const ht3 = new XMLHttpRequest();
                                                ht3.open("POST", url + '/Mensuras')
                                                ht3.setRequestHeader('Content-type', 'application/json; charset=utf-8');
                                                ht3.send(JSON.stringify({
                                                    //Post de Tabla Mensura
                                                    TipoMensura: TipoMensura,
                                                    ValorMensura: ValorMensura,
                                                    Dc: Dc.toString(),
                                                    UnidadNum: +UnidadNum,
                                                    TipoUnidad: TipoUnidad,
                                                    Unidad: Unidad,
                                                    Area: Area,
                                                    Contrato: Contrato,
                                                    Solar: Solar,
                                                    CostoEstimado: CostoEstimado,
                                                    Estado: Estado,
                                                    IdUsuarioCreaM: IdUsuarioCreaM,
                                                    FechaCreaM: FechaCreaM,
                                                    IdUsuarioModificaM: IdUsuarioModificaM,
                                                    FechaModificaM: FechaModificaM,
                                                    EquipoM: EquipoM
                                                }));
                                                ht3.onload = function () {
                                                    debugger
                                                    const xhr = new XMLHttpRequest();
                                                    xhr.open("POST", url + '/Derechoes')
                                                    xhr.setRequestHeader('Content-type', 'application/json; charset=utf-8');
                                                    xhr.send(JSON.stringify({
                                                        OrigenDerecho: OrigenDerecho,
                                                        Estatus: Estatus,
                                                        NumTitulo: NumTitulo,
                                                        Matricula: Matricula,
                                                        DateTitulo: DateTitulo,
                                                        Estado: Estado,
                                                        IdUsuarioCreaD: IdUsuarioCreaD,
                                                        FechaCreaD: FechaCreaD,
                                                        IdUsuarioModificaD: IdUsuarioModificaD,
                                                        FechaModificaD: FechaModificaD,
                                                        EquipoD: EquipoD
                                                    }));
                                                    xhr.onload = function () {
                                                        const ht = new XMLHttpRequest();
                                                        ht.open("POST", url + '/Situacions')
                                                        ht.setRequestHeader('Content-type', 'application/json; charset=utf-8');
                                                        ht.send(JSON.stringify({
                                                            //Post de Situacion
                                                            Area: AreaSituacion,
                                                            Ocupacion: Ocupacion,
                                                            Reporte: Reporte,
                                                            Comentarios: Comentarios,
                                                            UsoRecomendado: UsoRecomendado,
                                                            Estado: Estado,
                                                            FechaInicio: FechaInicio,
                                                            FechaConclusion: FechaConclusion,
                                                            IdUsuarioCreaS: IdUsuarioCreaS,
                                                            FechaCreaS: FechaCreaS,
                                                            IdUsuarioModificaS: IdUsuarioModificaS,
                                                            FechaModificaS: FechaModificaS,
                                                            EquipoS: EquipoS
                                                        }));
                                                        ht.onload = function () {
                                                            window.location.replace('Rlista.html')

                                                        }

                                                    }
                                                }
                                            }
                                        }
                                    }

                                }
                            },
                            success: function () {
                                const xhr = new XMLHttpRequest();
                                xhr.open("POST", `${url}/Coordenadas`)
                                xhr.setRequestHeader('Content-type', 'application/json; charset=utf-8')
                                xhr.send(JSON.stringify({
                                    //Post de Coordenadas
                                    X: X,
                                    Y: Y
                                }));
                                xhr.onload = function () {
                                    const xhr = new XMLHttpRequest();
                                    xhr.open("POST", `${url}/Auditoria`)
                                    xhr.setRequestHeader('Content-type', 'application/json; charset=utf-8')
                                    xhr.send(JSON.stringify({
                                        FechaCrea: new Date().toLocaleString(),
                                        FechaModifica: IdUsuarioModificaL,
                                        Equipo: EquipoL,
                                        UsuarioCrea: IdUsuarioCreaL,
                                        UsuarioModifica: IdUsuarioModificaL,
                                        Provincia: Provincia,
                                        Municipio: Municipio,
                                        Seccion: Seccion,
                                        Barrio: Barrio,
                                        Paraje: Paraje,
                                        Sector: Sector,
                                        Edificacion: Edificacion1,
                                        TipoEdificacion: TipoEdificacion,
                                        Mst2Edi: Mst2Edi,
                                        Terreno: Terreno1,
                                        Mst2: Mst2Terr,
                                        Estado: Estado,
                                        TipoMensura: TipoMensura,
                                        ValorMensura: ValorMensura,
                                        Matricula: Matricula,
                                        Dc: Dc.toString(),
                                        UnidadNum: +UnidadNum,
                                        TipoUnidad: TipoUnidad,
                                        Unidad: Unidad,
                                        AreaMensura: Area,
                                        Solar: Solar,
                                        CostoEstimado: CostoEstimado,
                                        OrigenDerecho: OrigenDerecho,
                                        Estatus: Estatus,
                                        NumTitulo: NumTitulo,
                                        DateTitulo: DateTitulo,
                                        Area: AreaSituacion,
                                        Ocupacion: Ocupacion,
                                        Reporte: Reporte,
                                        Comentarios: Comentarios,
                                        UsoRecomendado: UsoRecomendado,
                                        Estado: Estado,
                                        FechaInicio: FechaInicio,
                                        FechaConclusion: FechaConclusion,
                                        X: X,
                                        Y: Y
                                    }));
                                    xhr.onload = function () {
                                        const ht = new XMLHttpRequest();
                                        ht.open("POST", url + '/Edificacions')
                                        ht.setRequestHeader('Content-type', 'application/json; charset=utf-8');
                                        ht.send(JSON.stringify({
                                            Edificacion1: Edificacion1,
                                            TipoEdificacion: TipoEdificacion,
                                            Mst2: Mst2Edi,
                                            Estado: Estado,
                                            IdUsuarioCreaE: IdUsuarioCreaE,
                                            FechaCreaE: FechaCreaE,
                                            IdUsuarioModificaE: IdUsuarioModificaE,
                                            FechaModificaE: FechaModificaE,
                                            EquipoE: EquipoE
                                        }));
                                        ht.onload = function () {
                                            //Post de Tabla Terreno
                                            const ht2 = new XMLHttpRequest();
                                            ht2.open("POST", url + '/Terrenoes')
                                            ht2.setRequestHeader('Content-type', 'application/json; charset=utf-8');
                                            ht2.send(JSON.stringify({
                                                Terreno1: Terreno1,
                                                Mst2: Mst2Terr,
                                                Estado: Estado,
                                                IdUsuarioCreaT: IdUsuarioCreaT,
                                                FechaCreaT: FechaCreaT,
                                                IdUsuarioModificaT: IdUsuarioModificaT,
                                                FechaModificaT: FechaModificaT,
                                                EquipoT: EquipoT
                                            }));
                                            ht2.onload = function () {
                                                debugger
                                                const ht3 = new XMLHttpRequest();
                                                ht3.open("POST", url + '/Mensuras')
                                                ht3.setRequestHeader('Content-type', 'application/json; charset=utf-8');
                                                ht3.send(JSON.stringify({
                                                    //Post de Tabla Mensura
                                                    TipoMensura: TipoMensura,
                                                    ValorMensura: ValorMensura,
                                                    Dc: Dc.toString(),
                                                    UnidadNum: +UnidadNum,
                                                    TipoUnidad: TipoUnidad,
                                                    Unidad: Unidad,
                                                    Area: Area,
                                                    Solar: Solar,
                                                    CostoEstimado: CostoEstimado,
                                                    Contrato: Contrato,
                                                    Estado: Estado,
                                                    IdUsuarioCreaM: IdUsuarioCreaM,
                                                    FechaCreaM: FechaCreaM,
                                                    IdUsuarioModificaM: IdUsuarioModificaM,
                                                    FechaModificaM: FechaModificaM,
                                                    EquipoM: EquipoM
                                                }));
                                                ht3.onload = function () {
                                                    debugger
                                                    const xhr = new XMLHttpRequest();
                                                    xhr.open("POST", url + '/Derechoes')
                                                    xhr.setRequestHeader('Content-type', 'application/json; charset=utf-8');
                                                    xhr.send(JSON.stringify({
                                                        OrigenDerecho: OrigenDerecho,
                                                        Estatus: Estatus,
                                                        NumTitulo: NumTitulo,
                                                        Matricula: Matricula,
                                                        DateTitulo: DateTitulo,
                                                        Estado: Estado,
                                                        IdUsuarioCreaD: IdUsuarioCreaD,
                                                        FechaCreaD: FechaCreaD,
                                                        IdUsuarioModificaD: IdUsuarioModificaD,
                                                        FechaModificaD: FechaModificaD,
                                                        EquipoD: EquipoD
                                                    }));
                                                    xhr.onload = function () {
                                                        const ht = new XMLHttpRequest();
                                                        ht.open("POST", url + '/Situacions')
                                                        ht.setRequestHeader('Content-type', 'application/json; charset=utf-8');
                                                        ht.send(JSON.stringify({
                                                            //Post de Situacion
                                                            Area: AreaSituacion,
                                                            Ocupacion: Ocupacion,
                                                            Reporte: Reporte,
                                                            Comentarios: Comentarios,
                                                            UsoRecomendado: UsoRecomendado,
                                                            Estado: Estado,
                                                            FechaInicio: FechaInicio,
                                                            FechaConclusion: FechaConclusion,
                                                            IdUsuarioCreaS: IdUsuarioCreaS,
                                                            FechaCreaS: FechaCreaS,
                                                            IdUsuarioModificaS: IdUsuarioModificaS,
                                                            FechaModificaS: FechaModificaS,
                                                            EquipoS: EquipoS
                                                        }));
                                                        ht.onload = function () {
                                                            window.location.replace('Rlista.html')

                                                        }

                                                    }
                                                }
                                            }
                                        }
                                    }

                                }
                            }
                        });

                    });

                } else {
                    var formData = new FormData();

                    // console.log( that.temp );
                    formData.append('nombre', 'PdfId');
                    formData.append('direccion', '');
                    formData.append('fileData', '');

                    debugger
                    $.ajax({
                        url: `${url}/Pdf/PostPdf`,
                        type: "POST",
                        data: formData,
                        contentType: false,
                        processData: false,
                        error: function () {
                            const xhr = new XMLHttpRequest();
                            xhr.open("POST", `${url}/Coordenadas`)
                            xhr.setRequestHeader('Content-type', 'application/json; charset=utf-8')
                            xhr.send(JSON.stringify({
                                //Post de Coordenadas
                                X: X,
                                Y: Y
                            }));
                            xhr.onload = function () {
                                const xhr = new XMLHttpRequest();
                                xhr.open("POST", `${url}/Auditoria`)
                                xhr.setRequestHeader('Content-type', 'application/json; charset=utf-8')
                                xhr.send(JSON.stringify({
                                    FechaCrea: new Date().toLocaleString(),
                                    FechaModifica: IdUsuarioModificaL,
                                    Equipo: EquipoL,
                                    UsuarioCrea: IdUsuarioCreaL,
                                    UsuarioModifica: IdUsuarioModificaL,
                                    Provincia: Provincia,
                                    Municipio: Municipio,
                                    Seccion: Seccion,
                                    Barrio: Barrio,
                                    Paraje: Paraje,
                                    Sector: Sector,
                                    Edificacion: Edificacion1,
                                    TipoEdificacion: TipoEdificacion,
                                    Mst2Edi: Mst2Edi,
                                    Terreno: Terreno1,
                                    Mst2: Mst2Terr,
                                    Estado: Estado,
                                    TipoMensura: TipoMensura,
                                    ValorMensura: ValorMensura,
                                    Matricula: Matricula,
                                    Dc: Dc.toString(),
                                    UnidadNum: +UnidadNum,
                                    TipoUnidad: TipoUnidad,
                                    Unidad: Unidad,
                                    AreaMensura: Area,
                                    Solar: Solar,
                                    CostoEstimado: CostoEstimado,
                                    OrigenDerecho: OrigenDerecho,
                                    Estatus: Estatus,
                                    NumTitulo: NumTitulo,
                                    DateTitulo: DateTitulo,
                                    Area: AreaSituacion,
                                    Ocupacion: Ocupacion,
                                    Reporte: Reporte,
                                    Comentarios: Comentarios,
                                    UsoRecomendado: UsoRecomendado,
                                    Estado: Estado,
                                    FechaInicio: FechaInicio,
                                    FechaConclusion: FechaConclusion,
                                    X: X,
                                    Y: Y
                                }));
                                xhr.onload = function () {
                                    const ht = new XMLHttpRequest();
                                    ht.open("POST", url + '/Edificacions')
                                    ht.setRequestHeader('Content-type', 'application/json; charset=utf-8');
                                    ht.send(JSON.stringify({
                                        Edificacion1: Edificacion1,
                                        TipoEdificacion: TipoEdificacion,
                                        Mst2: Mst2Edi,
                                        Estado: Estado,
                                        IdUsuarioCreaE: IdUsuarioCreaE,
                                        FechaCreaE: FechaCreaE,
                                        IdUsuarioModificaE: IdUsuarioModificaE,
                                        FechaModificaE: FechaModificaE,
                                        EquipoE: EquipoE
                                    }));
                                    ht.onload = function () {
                                        //Post de Tabla Terreno
                                        const ht2 = new XMLHttpRequest();
                                        ht2.open("POST", url + '/Terrenoes')
                                        ht2.setRequestHeader('Content-type', 'application/json; charset=utf-8');
                                        ht2.send(JSON.stringify({
                                            Terreno1: Terreno1,
                                            Mst2: Mst2Terr,
                                            Estado: Estado,
                                            IdUsuarioCreaT: IdUsuarioCreaT,
                                            FechaCreaT: FechaCreaT,
                                            IdUsuarioModificaT: IdUsuarioModificaT,
                                            FechaModificaT: FechaModificaT,
                                            EquipoT: EquipoT
                                        }));
                                        ht2.onload = function () {
                                            debugger
                                            const ht3 = new XMLHttpRequest();
                                            ht3.open("POST", url + '/Mensuras')
                                            ht3.setRequestHeader('Content-type', 'application/json; charset=utf-8');
                                            ht3.send(JSON.stringify({
                                                //Post de Tabla Mensura
                                                TipoMensura: TipoMensura,
                                                ValorMensura: ValorMensura,
                                                Dc: Dc.toString(),
                                                UnidadNum: +UnidadNum,
                                                TipoUnidad: TipoUnidad,
                                                Unidad: Unidad,
                                                Area: Area,
                                                Solar: Solar,
                                                Contrato: Contrato,
                                                CostoEstimado: CostoEstimado,
                                                Estado: Estado,
                                                IdUsuarioCreaM: IdUsuarioCreaM,
                                                FechaCreaM: FechaCreaM,
                                                IdUsuarioModificaM: IdUsuarioModificaM,
                                                FechaModificaM: FechaModificaM,
                                                EquipoM: EquipoM
                                            }));
                                            ht3.onload = function () {
                                                debugger
                                                const xhr = new XMLHttpRequest();
                                                xhr.open("POST", url + '/Derechoes')
                                                xhr.setRequestHeader('Content-type', 'application/json; charset=utf-8');
                                                xhr.send(JSON.stringify({
                                                    OrigenDerecho: OrigenDerecho,
                                                    Estatus: Estatus,
                                                    NumTitulo: NumTitulo,
                                                    Matricula: Matricula,
                                                    DateTitulo: DateTitulo,
                                                    Estado: Estado,
                                                    IdUsuarioCreaD: IdUsuarioCreaD,
                                                    FechaCreaD: FechaCreaD,
                                                    IdUsuarioModificaD: IdUsuarioModificaD,
                                                    FechaModificaD: FechaModificaD,
                                                    EquipoD: EquipoD
                                                }));
                                                xhr.onload = function () {
                                                    const ht = new XMLHttpRequest();
                                                    ht.open("POST", url + '/Situacions')
                                                    ht.setRequestHeader('Content-type', 'application/json; charset=utf-8');
                                                    ht.send(JSON.stringify({
                                                        //Post de Situacion
                                                        Area: AreaSituacion,
                                                        Ocupacion: Ocupacion,
                                                        Reporte: Reporte,
                                                        Comentarios: Comentarios,
                                                        UsoRecomendado: UsoRecomendado,
                                                        Estado: Estado,
                                                        FechaInicio: FechaInicio,
                                                        FechaConclusion: FechaConclusion,
                                                        IdUsuarioCreaS: IdUsuarioCreaS,
                                                        FechaCreaS: FechaCreaS,
                                                        IdUsuarioModificaS: IdUsuarioModificaS,
                                                        FechaModificaS: FechaModificaS,
                                                        EquipoS: EquipoS
                                                    }));
                                                    ht.onload = function () {
                                                        window.location.replace('Rlista.html')

                                                    }

                                                }
                                            }
                                        }
                                    }
                                }

                            }
                        },
                        success: function () {
                            const xhr = new XMLHttpRequest();
                            xhr.open("POST", `${url}/Coordenadas`)
                            xhr.setRequestHeader('Content-type', 'application/json; charset=utf-8')
                            xhr.send(JSON.stringify({
                                //Post de Coordenadas
                                X: X,
                                Y: Y
                            }));
                            xhr.onload = function () {
                                const xhr = new XMLHttpRequest();
                                xhr.open("POST", `${url}/Auditoria`)
                                xhr.setRequestHeader('Content-type', 'application/json; charset=utf-8')
                                xhr.send(JSON.stringify({
                                    FechaCrea: new Date().toLocaleString(),
                                    FechaModifica: IdUsuarioModificaL,
                                    Equipo: EquipoL,
                                    UsuarioCrea: IdUsuarioCreaL,
                                    UsuarioModifica: IdUsuarioModificaL,
                                    Provincia: Provincia,
                                    Municipio: Municipio,
                                    Seccion: Seccion,
                                    Barrio: Barrio,
                                    Paraje: Paraje,
                                    Sector: Sector,
                                    Edificacion: Edificacion1,
                                    TipoEdificacion: TipoEdificacion,
                                    Mst2Edi: Mst2Edi,
                                    Terreno: Terreno1,
                                    Mst2: Mst2Terr,
                                    Estado: Estado,
                                    TipoMensura: TipoMensura,
                                    ValorMensura: ValorMensura,
                                    Matricula: Matricula,
                                    Dc: Dc.toString(),
                                    UnidadNum: +UnidadNum,
                                    TipoUnidad: TipoUnidad,
                                    Unidad: Unidad,
                                    AreaMensura: Area,
                                    Solar: Solar,
                                    CostoEstimado: CostoEstimado,
                                    OrigenDerecho: OrigenDerecho,
                                    Estatus: Estatus,
                                    NumTitulo: NumTitulo,
                                    DateTitulo: DateTitulo,
                                    Area: AreaSituacion,
                                    Ocupacion: Ocupacion,
                                    Reporte: Reporte,
                                    Comentarios: Comentarios,
                                    UsoRecomendado: UsoRecomendado,
                                    Estado: Estado,
                                    FechaInicio: FechaInicio,
                                    FechaConclusion: FechaConclusion,
                                    X: X,
                                    Y: Y
                                }));
                                xhr.onload = function () {
                                    const ht = new XMLHttpRequest();
                                    ht.open("POST", url + '/Edificacions')
                                    ht.setRequestHeader('Content-type', 'application/json; charset=utf-8');
                                    ht.send(JSON.stringify({
                                        Edificacion1: Edificacion1,
                                        TipoEdificacion: TipoEdificacion,
                                        Mst2: Mst2Edi,
                                        Estado: Estado,
                                        IdUsuarioCreaE: IdUsuarioCreaE,
                                        FechaCreaE: FechaCreaE,
                                        IdUsuarioModificaE: IdUsuarioModificaE,
                                        FechaModificaE: FechaModificaE,
                                        EquipoE: EquipoE
                                    }));
                                    ht.onload = function () {
                                        //Post de Tabla Terreno
                                        const ht2 = new XMLHttpRequest();
                                        ht2.open("POST", url + '/Terrenoes')
                                        ht2.setRequestHeader('Content-type', 'application/json; charset=utf-8');
                                        ht2.send(JSON.stringify({
                                            Terreno1: Terreno1,
                                            Mst2: Mst2Terr,
                                            Estado: Estado,
                                            IdUsuarioCreaT: IdUsuarioCreaT,
                                            FechaCreaT: FechaCreaT,
                                            IdUsuarioModificaT: IdUsuarioModificaT,
                                            FechaModificaT: FechaModificaT,
                                            EquipoT: EquipoT
                                        }));
                                        ht2.onload = function () {
                                            const ht3 = new XMLHttpRequest();
                                            ht3.open("POST", url + '/Mensuras')
                                            ht3.setRequestHeader('Content-type', 'application/json; charset=utf-8');
                                            ht3.send(JSON.stringify({
                                                //Post de Tabla Mensura
                                                TipoMensura: TipoMensura,
                                                ValorMensura: ValorMensura,
                                                Dc: Dc.toString(),
                                                UnidadNum: +UnidadNum,
                                                TipoUnidad: TipoUnidad,
                                                Unidad: Unidad,
                                                Area: Area,
                                                Solar: Solar,
                                                CostoEstimado: CostoEstimado,
                                                Estado: Estado,
                                                IdUsuarioCreaM: IdUsuarioCreaM,
                                                FechaCreaM: FechaCreaM,
                                                IdUsuarioModificaM: IdUsuarioModificaM,
                                                FechaModificaM: FechaModificaM,
                                                EquipoM: EquipoM
                                            }));
                                            ht3.onload = function () {
                                                const xhr = new XMLHttpRequest();
                                                xhr.open("POST", url + '/Derechoes')
                                                xhr.setRequestHeader('Content-type', 'application/json; charset=utf-8');
                                                xhr.send(JSON.stringify({
                                                    OrigenDerecho: OrigenDerecho,
                                                    Estatus: Estatus,
                                                    NumTitulo: NumTitulo,
                                                    Matricula: Matricula,
                                                    DateTitulo: DateTitulo,
                                                    Estado: Estado,
                                                    IdUsuarioCreaD: IdUsuarioCreaD,
                                                    FechaCreaD: FechaCreaD,
                                                    IdUsuarioModificaD: IdUsuarioModificaD,
                                                    FechaModificaD: FechaModificaD,
                                                    EquipoD: EquipoD
                                                }));
                                                xhr.onload = function () {
                                                    const ht = new XMLHttpRequest();
                                                    ht.open("POST", url + '/Situacions')
                                                    ht.setRequestHeader('Content-type', 'application/json; charset=utf-8');
                                                    ht.send(JSON.stringify({
                                                        //Post de Situacion
                                                        Area: AreaSituacion,
                                                        Ocupacion: Ocupacion,
                                                        Reporte: Reporte,
                                                        Comentarios: Comentarios,
                                                        UsoRecomendado: UsoRecomendado,
                                                        Estado: Estado,
                                                        FechaInicio: FechaInicio,
                                                        FechaConclusion: FechaConclusion,
                                                        IdUsuarioCreaS: IdUsuarioCreaS,
                                                        FechaCreaS: FechaCreaS,
                                                        IdUsuarioModificaS: IdUsuarioModificaS,
                                                        FechaModificaS: FechaModificaS,
                                                        EquipoS: EquipoS
                                                    }));
                                                    ht.onload = function () {
                                                        window.location.replace('Rlista.html')

                                                    }

                                                }
                                            }
                                        }
                                    }
                                }

                            }
                        }
                    });
                }
            }


        }

        /* Dinamica Tipo de Origen de Derecho */
        OrigenDerecho.addEventListener("change", function () {
            if (document.getElementById('OrigenDerecho').value == "Contrato de Alquiler") {
                conHi.hidden = false
            } else {
                conHi.hidden = true
            }
        });

        $('#OrigenDerecho').on('changed.bs.select', function () {
            if (document.getElementById('OrigenDerecho').value == "Contrato de Alquiler") {
                conHi.hidden = false
            } else {
                conHi.hidden = true
            }
        });
        break;
}
