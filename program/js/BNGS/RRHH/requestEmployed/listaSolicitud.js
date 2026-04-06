switch (user) {
      case user = null:
            window.location.replace('index.html')
            break;
      default:
            security()

            //Variables ID
            var Id = 0
            var IdComposicionFamiliar = 0
            var IdExperienciaTrabajo = 0
            var IdCasoEmeregencia = 0
            var IdEducacion = 0
            var IdInformacionComplementaria = 0
            var IdUsoExclusivo = 0

            //Dividir Fecha
            function fecha(valor) {
                  var elem = valor.split('-')
                  dia = elem[2]
                  mes = elem[1]
                  year = elem[0]
                  return `${dia}-${mes}-${year}`
            }

            //Saber el Valor de RadioButton 
            function saberValor(valor) {
                  for (const rb of valor) {
                        if (rb.checked) {
                              valor = rb.value;
                              //console.log(valor)
                              return valor;
                        }
                  }
            }

            //Saber el Valor de CheckBox
            function checkbox(name) {
                  const checkboxes = document.querySelectorAll(`input[name="${name}"]:checked`);
                  let values = [];
                  checkboxes.forEach((checkbox) => {
                        values.push(checkbox.value);
                  });
                  return values;
            }

            //Historial de Certificados
            function lista() {
                  //Request Get Datatable
                  axios.get(url + '/DatosPersonales/Get', {
                        responseType: 'json'
                  })
                        .then(function (res) {
                              if (res.status == 200) {
                                    $(document).ready(function () {
                                          var table = $('#table').DataTable({


                                                //Agregando datos recibidos a aray data
                                                data: res.data,

                                                //Columnas de las tablas
                                                columns: [
                                                      { data: 'cedula' },
                                                      { data: 'nombres' },
                                                      { data: 'apellidos' },
                                                      { data: 'puestoSolicitado' },


                                                ],
                                                aLengthMenu: [[-1], ["Todo"]],

                                                //Cambiando el Lenguaje por defecto a Español
                                                language: {
                                                      "sProcessing": "Procesando...",
                                                      "sLengthMenu": "Mostrar _MENU_ registros",
                                                      "sZeroRecords": "No se encontraron resultados",
                                                      "sEmptyTable": "Ningún dato disponible en esta tabla",
                                                      "sInfo": "Mostrando registros del _START_ al _END_ de un total de _TOTAL_ registros",
                                                      "sInfoEmpty": "Mostrando registros del 0 al 0 de un total de 0 registros",
                                                      "sInfoFiltered": "(filtrado de un total de _MAX_ registros)",
                                                      "sInfoPostFix": "",
                                                      "sSearch": "Buscar:",
                                                      "sUrl": "",
                                                      "sInfoThousands": ",",
                                                      "sLoadingRecords": "Cargando...",
                                                      "oPaginate": {
                                                            "sFirst": "Primero",
                                                            "sLast": "Último",
                                                            "sNext": "Siguiente",
                                                            "sPrevious": "Anterior"
                                                      },
                                                      "oAria": {
                                                            "sSortAscending": ": Activar para ordenar la columna de manera ascendente",
                                                            "sSortDescending": ": Activar para ordenar la columna de manera descendente"
                                                      }
                                                }
                                          })
                                          // Al hace click en la fila
                                          $('#table tbody').on('click', 'tr', function () {
                                                var data = table.row(this).data();
                                                limpiar()
                                                $('#detailsSolicitud').modal();
                                                swal({
                                                      title: 'Empleado Seleccionado',
                                                      text: 'Ha seleccionado al empleado satisfactoriamente',
                                                      icon: `success`,
                                                      buttons: false,
                                                      timer: 1000

                                                })

                                                //Datos Personales
                                                Id = data.id
                                                IdComposicionFamiliar = data.idComposicionFamiliar
                                                IdExperienciaTrabajo = data.idExperienciaTrabajo
                                                IdCasoEmeregencia = data.idCasoEmergencia
                                                IdEducacion = data.idEducacion
                                                IdUsoExclusivo = data.idUsoExclusivo
                                                IdInformacionComplementaria = data.idInformacionComplementaria
                                                debugger
                                                document.getElementById('Nombres').value = data.nombres
                                                document.getElementById('Apellidos').value = data.apellidos
                                                document.getElementById('Cedula').value = data.cedula
                                                document.getElementById('FechaNacimiento').value = data.fechaNacimiento
                                                document.getElementById('Nacionalidad').value = data.nacionalidad
                                                document.getElementById('LugarNacimiento').value = data.lugarNacimiento
                                                document.getElementById('Direccion').value = data.direccion
                                                document.getElementById('Telefono').value = data.telefono
                                                document.getElementById('CorreoElectronico').value = data.correo
                                                switch (data.estadoCivil, true) {
                                                      case data.estadoCivil == 'Soltero(a)':
                                                            document.getElementById('Soltero(a)').checked = true
                                                            break;

                                                      case data.estadoCivil == 'Casado(a)':
                                                            document.getElementById('Casado(a)').checked = true
                                                            break;

                                                      case data.estadoCivil == 'Divorciado(a)':
                                                            document.getElementById('Divorciado(a)').checked = true
                                                            break; s
                                                }
                                                $('#EstadoCivil').selectpicker('refresh');

                                                switch (data.vehiculo, true) {
                                                      case data.vehiculo == 'Si':
                                                            document.getElementById('SiVehiculo').checked = true
                                                            break;

                                                      case data.vehiculo == 'No':
                                                            document.getElementById('NoVehiculo').checked = true
                                                            break;
                                                }
                                                $('#Vehiculo').selectpicker('refresh');

                                                switch (data.licenciaC, true) {
                                                      case data.licenciaC == 'Si':
                                                            document.getElementById('SiLicencia').checked = true
                                                            break;

                                                      case data.licenciaC == 'No':
                                                            document.getElementById('NoLicencia').checked = true
                                                            break;
                                                }
                                                $('#Licencia').selectpicker('refresh');

                                                switch (data.ars, true) {
                                                      case data.ars == 'Si':
                                                            document.getElementById('SiARS').checked = true
                                                            break;

                                                      case data.ars == 'No':
                                                            document.getElementById('NoARS').checked = true
                                                            break;
                                                }
                                                $('#ARS').selectpicker('refresh');

                                                switch (data.afp, true) {
                                                      case data.afp == 'Si':
                                                            document.getElementById('SiAFP').checked = true
                                                            break;

                                                      case data.afp == 'No':
                                                            document.getElementById('NoAFP').checked = true
                                                            break;

                                                }
                                                $('#AFP').selectpicker('refresh');

                                                document.getElementById('ARSP').value = data.arsp
                                                document.getElementById('AFPP').value = data.afpp
                                                document.getElementById('PuestoSolicitado').value = data.puestoSolicitado

                                                //Composicion Familiar
                                                document.getElementById('NombreConyugue').value = data.conyuge
                                                document.getElementById('NacimientoConyugue').value = data.nacimientoConyuge

                                                switch (data.trabajaConyuge, true) {
                                                      case data.trabajaConyuge == 'Si':
                                                            document.getElementById('SiTrabaja').checked = true
                                                            break;

                                                      case data.trabajaConyuge == 'No':
                                                            document.getElementById('NoTrabaja').checked = true
                                                            break;
                                                }
                                                $('#Trabaja').selectpicker('refresh');
                                                /* document.getElementById('Trabaja').value = data.trabajaConyuge */
                                                document.getElementById('Donde').value = data.dondeConyuge
                                                document.getElementById('NombrePadre').value = data.nombrePadre
                                                document.getElementById('TelPadre').value = data.telefonoPadre
                                                document.getElementById('NacimientoPadre').value = data.nacimientoPadre
                                                document.getElementById('NombreMadre').value = data.nombreMadre
                                                document.getElementById('TelMadre').value = data.telefonoMadre
                                                document.getElementById('NacimientoMadre').value = data.nacimientoMadre
                                                document.getElementById('NombreHijo1').value = data.nombreHijo1
                                                document.getElementById('TelHijo1').value = data.telefonoHijo1
                                                document.getElementById('NacimientoHijo1').value = data.nacimientoHijo1
                                                document.getElementById('NombreHijo2').value = data.nombreHijo2
                                                document.getElementById('TelHijo2').value = data.telefonoHijo2
                                                document.getElementById('NacimientoHijo2').value = data.nacimientoHijo2

                                                //Experiencia Trabajo
                                                document.getElementById('Empresa1').value = data.empresa1
                                                document.getElementById('Sueldo1').value = data.sueldoEmpresa1
                                                document.getElementById('TelEmpresa1').value = data.telefonoEmpresa1
                                                document.getElementById('SupEmpresa1').value = data.supervisorEmpresa1
                                                document.getElementById('Direccion1').value = data.direccionEmpresa1
                                                document.getElementById('Empresa2').value = data.empresa2
                                                document.getElementById('Sueldo2').value = data.sueldoEmpresa2
                                                document.getElementById('TelEmpresa2').value = data.telefonoEmpresa2
                                                document.getElementById('SupEmpresa2').value = data.supervisorEmpresa2
                                                document.getElementById('Direccion2').value = data.direccionEmpresa2

                                                //Caso de Emergencia
                                                document.getElementById('CENombre1').value = data.persona1C
                                                document.getElementById('CETel1').value = data.telefono1C
                                                document.getElementById('CENombre2').value = data.persona2C
                                                document.getElementById('CETel2').value = data.telefono2C
                                                document.getElementById('CENombre3').value = data.persona3C
                                                document.getElementById('CETel3').value = data.telefono3C
                                                document.getElementById('CEParentesco1').value = data.parentesco1C
                                                document.getElementById('CEDireccion1').value = data.direccion1C
                                                document.getElementById('CEParentesco2').value = data.parentesco2C
                                                document.getElementById('CEDireccion2').value = data.direccion2C
                                                document.getElementById('CEParentesco3').value = data.parentesco3C
                                                document.getElementById('CEDireccion3').value = data.direccion3C

                                                //Educacion
                                                document.getElementById('PInstitucion').value = data.primaria
                                                document.getElementById('PFechaInicio').value = data.inicioPrimaria
                                                document.getElementById('PFechaSalida').value = data.finalioPrimaria
                                                document.getElementById('PTitulo').value = data.tituloPrimaria
                                                document.getElementById('SInstitucion').value = data.secundaria
                                                document.getElementById('SFechaInicio').value = data.inicioSecundaria
                                                document.getElementById('SFechaSalida').value = data.finalioSecundaria
                                                document.getElementById('STitulo').value = data.tituloSecundaria
                                                document.getElementById('UInstitucion').value = data.universitaria
                                                document.getElementById('UFechaInicio').value = data.inicioUniversitaria
                                                document.getElementById('UFechaSalida').value = data.finalioUniversitaria
                                                document.getElementById('UTitulo').value = data.tituloUniversitaria
                                                document.getElementById('PGInstitucion').value = data.postGrado
                                                document.getElementById('PGFechaInicio').value = data.inicioPostGrado
                                                document.getElementById('PGFechaSalida').value = data.finalioPostGrado
                                                document.getElementById('PGTitulo').value = data.tituloPostGrado
                                                document.getElementById('MInstitucion').value = data.maestria
                                                document.getElementById('MFechaInicio').value = data.inicioMaestria
                                                document.getElementById('MFechaSalida').value = data.finalioMaestria
                                                document.getElementById('MTitulo').value = data.tituloMaestria
                                                document.getElementById('TInstitucion').value = data.tecnico
                                                document.getElementById('TFechaInicio').value = data.inicioTecnico
                                                document.getElementById('TFechaSalida').value = data.finalioTecnico
                                                document.getElementById('TTitulo').value = data.tituloTecnico

                                                //Informacion Complementaria
                                                data.equipos.includes('Fax') ? document.getElementById('Fax').checked = true : document.getElementById('Fax').checked = false
                                                data.equipos.includes('Computadora') ? document.getElementById('Computadora').checked = true : document.getElementById('Computadora').checked = false
                                                data.equipos.includes('Copiadora') ? document.getElementById('Copiadora').checked = true : document.getElementById('Copiadora').checked = false
                                                data.equipos.includes('Calculadora') ? document.getElementById('Calculadora').checked = true : document.getElementById('Calculadora').checked = false
                                                data.equipos.includes('Maquina de Escribir') ? document.getElementById('MaquinaEscribir').checked = true : document.getElementById('MaquinaEscribir').checked = false
                                                data.equipos.includes('Protectora de cheques') ? document.getElementById('ProtectoraCheques').checked = true : document.getElementById('ProtectoraCheques').checked = false
                                                data.equipos.includes('Central Teléfonica') ? document.getElementById('CenTel').checked = true : document.getElementById('CenTel').checked = false

                                                document.getElementById('EquiposOtros').value = data.otrosEquipos
                                                switch (data.deporte, true) {
                                                      case data.deporte == 'Si':
                                                            document.getElementById('SiDeporte').checked = true
                                                            break;

                                                      case data.deporte == 'No':
                                                            document.getElementById('NoDeporte').checked = true
                                                            break;
                                                }
                                                $('#Deporte').selectpicker('refresh');

                                                switch (data.familiares, true) {
                                                      case data.familiares == 'Si':
                                                            document.getElementById('SiFamilia').checked = true
                                                            break;

                                                      case data.familiares == 'No':
                                                            document.getElementById('NoFamilia').checked = true
                                                            break;
                                                }
                                                $('#Familia').selectpicker('refresh');

                                                switch (data.trabajo, true) {
                                                      case data.trabajo == 'Si':
                                                            document.getElementById('SiEUEmpleado').checked = true
                                                            break;

                                                      case data.trabajo == 'No':
                                                            document.getElementById('NoEUEmpleado').checked = true
                                                            break;
                                                }
                                                $('#Familia').selectpicker('refresh');

                                                document.getElementById('ExplicacionTrabajo').value = data.explicacionTrabajo
                                                document.getElementById('Idiomas').value = data.idiomas
                                                document.getElementById('InstitucionTrabajo').value = data.insitucionLabora

                                                //Uso Exclusivo
                                                data.estatus.includes('Entrevistado') ? document.getElementById('Entrevistado').checked = true : document.getElementById('Entrevistado').checked = false
                                                data.estatus.includes('Evaluado') ? document.getElementById('Evaluado').checked = true : document.getElementById('Evaluado').checked = false
                                                data.estatus.includes('Descartado') ? document.getElementById('Descartado').checked = true : document.getElementById('Descartado').checked = false
                                                data.estatus.includes('Contratado') ? document.getElementById('Contratado').checked = true : document.getElementById('Contratado').checked = false

                                                document.getElementById('Observaciones').value = data.observaciones
                                                document.getElementById('Entrevistador').value = data.entrevistador
                                                document.getElementById('Cargo').value = data.cargo

                                          });
                                    });

                              }
                        })
                        .catch(function (error) {
                              if (error.response) {
                                    swal({
                                          title: "Error de Connection",
                                          text: "Contactarse con Mesa de Ayuda",
                                          icon: "error",
                                    });
                              }
                        });
            }

            //Limpiar Inputs
            function limpiar() {
                  document.getElementById('Nombres').value = ""
                  document.getElementById('Apellidos').value = ""
                  document.getElementById('Cedula').value = ""
                  document.getElementById('FechaNacimiento').value = ""
                  document.getElementById('Nacionalidad').value = ""
                  document.getElementById('LugarNacimiento').value = ""
                  document.getElementById('Direccion').value = ""
                  document.getElementById('Telefono').value = ""
                  document.getElementById('CorreoElectronico').value = ""
                  document.getElementById('PuestoSolicitado').value = ""
                  document.getElementById('ARSP').value = ""
                  document.getElementById('AFPP').value = ""
                  document.getElementById('NombreConyugue').value = ""
                  document.getElementById('NacimientoConyugue').value = ""
                  document.getElementById('Donde').value = ""
                  document.getElementById('NombrePadre').value = ""
                  document.getElementById('TelPadre').value = ""
                  document.getElementById('NacimientoPadre').value = ""
                  document.getElementById('NombreMadre').value = ""
                  document.getElementById('TelMadre').value = ""
                  document.getElementById('NacimientoMadre').value = ""
                  document.getElementById('NombreHijo1').value = ""
                  document.getElementById('TelHijo1').value = ""
                  document.getElementById('NacimientoHijo1').value = ""
                  document.getElementById('NombreHijo2').value = ""
                  document.getElementById('TelHijo2').value = ""
                  document.getElementById('NacimientoHijo2').value = ""
                  document.getElementById('Empresa1').value = ""
                  document.getElementById('Sueldo1').value = ""
                  document.getElementById('TelEmpresa1').value = ""
                  document.getElementById('SupEmpresa1').value = ""
                  document.getElementById('Direccion1').value = ""
                  document.getElementById('Empresa2').value = ""
                  document.getElementById('Sueldo2').value = ""
                  document.getElementById('TelEmpresa2').value = ""
                  document.getElementById('SupEmpresa2').value = ""
                  document.getElementById('Direccion2').value = ""
                  document.getElementById('CENombre1').value = ""
                  document.getElementById('CETel1').value = ""
                  document.getElementById('CEParentesco1').value = ""
                  document.getElementById('CEDireccion1').value = ""
                  document.getElementById('CENombre2').value = ""
                  document.getElementById('CETel2').value = ""
                  document.getElementById('CEParentesco2').value = ""
                  document.getElementById('CEDireccion2').value = ""
                  document.getElementById('CENombre3').value = ""
                  document.getElementById('CETel3').value = ""
                  document.getElementById('CEParentesco3').value = ""
                  document.getElementById('CEDireccion3').value = ""
                  document.getElementById('PInstitucion').value = ""
                  document.getElementById('PFechaInicio').value = ""
                  document.getElementById('PFechaSalida').value = ""
                  document.getElementById('PTitulo').value = ""
                  document.getElementById('SInstitucion').value = ""
                  document.getElementById('SFechaInicio').value = ""
                  document.getElementById('SFechaSalida').value = ""
                  document.getElementById('STitulo').value = ""
                  document.getElementById('UInstitucion').value = ""
                  document.getElementById('UFechaInicio').value = ""
                  document.getElementById('UFechaSalida').value = ""
                  document.getElementById('UTitulo').value = ""
                  document.getElementById('PGInstitucion').value = ""
                  document.getElementById('PGFechaInicio').value = ""
                  document.getElementById('PGFechaSalida').value = ""
                  document.getElementById('PGTitulo').value = ""
                  document.getElementById('MInstitucion').value = ""
                  document.getElementById('MFechaInicio').value = ""
                  document.getElementById('MFechaSalida').value = ""
                  document.getElementById('MTitulo').value = ""
                  document.getElementById('TInstitucion').value = ""
                  document.getElementById('TFechaInicio').value = ""
                  document.getElementById('TFechaSalida').value = ""
                  document.getElementById('TTitulo').value = ""
                  document.getElementById('Idiomas').value = ""
                  document.getElementById('ExplicacionTrabajo').value = ""
                  document.getElementById('InstitucionTrabajo').value = ""
                  document.getElementById('Observaciones').value = ""
                  document.getElementById('Entrevistado').value = ""
                  document.getElementById('Cargo').value = ""
                  document.getElementById('Soltero(a)').checked = false
                  document.getElementById('Casado(a)').checked = false
                  document.getElementById('Divorciado(a)').checked = false
                  document.getElementById('SiVehiculo').checked = false
                  document.getElementById('NoVehiculo').checked = false
                  document.getElementById('SiLicencia').checked = false
                  document.getElementById('NoLicencia').checked = false
                  document.getElementById('SiARS').checked = false
                  document.getElementById('NoARS').checked = false
                  document.getElementById('SiAFP').checked = false
                  document.getElementById('NoAFP').checked = false
                  document.getElementById('SiTrabaja').checked = false
                  document.getElementById('NoTrabaja').checked = false
                  document.getElementById('SiDeporte').checked = false
                  document.getElementById('NoDeporte').checked = false
                  document.getElementById('SiFamilia').checked = false
                  document.getElementById('NoFamilia').checked = false
                  document.getElementById('SiEUEmpleado').checked = false
                  document.getElementById('NoEUEmpleado').checked = false
                  $('select').selectpicker('refresh');
            }

            //Refrescar Tabla
            function refreshTable(tableId, urlData) {
                  axios.get(`${urlData}`, {
                        responseType: 'json'
                  })
                        .then(function (res) {
                              var json = res.data
                              table = $(tableId).dataTable();
                              oSettings = table.fnSettings();

                              table.fnClearTable(this);

                              for (var i = 0; i < json.length; i++) {
                                    table.oApi._fnAddData(oSettings, json[i]);
                              }

                              oSettings.aiDisplay = oSettings.aiDisplayMaster.slice();
                              table.fnDraw();
                        });
            }

            //Editar Datos
            function editar() {
                  //Datos Personales 
                  var Nombres = document.getElementById('Nombres').value
                  var Apellidos = document.getElementById('Apellidos').value
                  var Cedula = document.getElementById('Cedula').value
                  var FechaNacimiento = document.getElementById('FechaNacimiento').value
                  var Nacionalidad = document.getElementById('Nacionalidad').value
                  var LugarNacimiento = document.getElementById('LugarNacimiento').value
                  var Direccion = document.getElementById('Direccion').value
                  var Telefono = document.getElementById('Telefono').value
                  var Correo = document.getElementById('CorreoElectronico').value
                  var EstadoCivil = saberValor(document.querySelectorAll('input[name="EstadoCivil"]:checked'))
                  var Vehiculo = saberValor(document.querySelectorAll('input[name="Vehiculo"]:checked'))
                  var LicenciaC = saberValor(document.querySelectorAll('input[name="Licencia"]:checked'))
                  var ARS = saberValor(document.querySelectorAll('input[name="ARS"]:checked'))
                  var AFP = saberValor(document.querySelectorAll('input[name="AFP"]:checked'))
                  var PuestoSolicitado = document.getElementById('PuestoSolicitado').value
                  var ARSP = document.getElementById('ARSP').value
                  var AFPP = document.getElementById('AFPP').value

                  //Composicion Familiar 
                  var Conyuge = document.getElementById('NombreConyugue').value
                  var NacimientoConyugue = document.getElementById('NacimientoConyugue').value
                  var TrabajaConyuge = saberValor(document.querySelectorAll('input[name="Trabaja"]:checked'))
                  var DondeConyuge = document.getElementById('Donde').value
                  var NombrePadre = document.getElementById('NombrePadre').value
                  var TelefonoPadre = document.getElementById('TelPadre').value
                  var NacimientoPadre = document.getElementById('NacimientoPadre').value
                  var NombreMadre = document.getElementById('NombreMadre').value
                  var TelefonoMadre = document.getElementById('TelMadre').value
                  var NacimientoMadre = document.getElementById('NacimientoMadre').value
                  var NombreHijo1 = document.getElementById('NombreHijo1').value
                  var TelefonoHijo1 = document.getElementById('TelHijo1').value
                  var NacimientoHijo1 = document.getElementById('NacimientoHijo1').value
                  var NombreHijo2 = document.getElementById('NombreHijo2').value
                  var TelefonoHijo2 = document.getElementById('TelHijo2').value
                  var NacimientoHijo2 = document.getElementById('NacimientoHijo2').value

                  //Experiencia Trabajo
                  var Empresa1 = document.getElementById('Empresa1').value
                  var SueldoEmpresa1 = document.getElementById('Sueldo1').value
                  var TelefonoEmpresa1 = document.getElementById('TelEmpresa1').value
                  var SupervisorEmpresa1 = document.getElementById('SupEmpresa1').value
                  var DireccionEmpresa1 = document.getElementById('Direccion1').value
                  var Empresa2 = document.getElementById('Empresa2').value
                  var SueldoEmpresa2 = document.getElementById('Sueldo2').value
                  var TelefonoEmpresa2 = document.getElementById('TelEmpresa2').value
                  var SupervisorEmpresa2 = document.getElementById('SupEmpresa2').value
                  var DireccionEmpresa2 = document.getElementById('Direccion2').value

                  //Caso Emergencia
                  var Persona1C = document.getElementById('CENombre1').value
                  var Telefono1C = document.getElementById('CETel1').value
                  var Parentesco1C = document.getElementById('CEParentesco1').value
                  var Direccion1C = document.getElementById('CEDireccion1').value
                  var Persona2C = document.getElementById('CENombre2').value
                  var Telefono2C = document.getElementById('CETel2').value
                  var Parentesco2C = document.getElementById('CEParentesco2').value
                  var Direccion2C = document.getElementById('CEDireccion2').value
                  var Persona3C = document.getElementById('CENombre3').value
                  var Telefono3C = document.getElementById('CETel3').value
                  var Parentesco3C = document.getElementById('CEParentesco3').value
                  var Direccion3C = document.getElementById('CEDireccion3').value

                  //Educacion
                  var Primaria = document.getElementById('PInstitucion').value
                  var InicioPrimaria = document.getElementById('PFechaInicio').value
                  var FinalioPrimaria = document.getElementById('PFechaSalida').value
                  var TituloPrimaria = document.getElementById('PTitulo').value
                  var Secundaria = document.getElementById('SInstitucion').value
                  var InicioSecundaria = document.getElementById('SFechaInicio').value
                  var FinalioSecundaria = document.getElementById('SFechaSalida').value
                  var TituloSecundaria = document.getElementById('STitulo').value
                  var Universitaria = document.getElementById('UInstitucion').value
                  var InicioUniversitaria = document.getElementById('UFechaInicio').value
                  var FinalioUniversitaria = document.getElementById('UFechaSalida').value
                  var TituloUniversitaria = document.getElementById('UTitulo').value
                  var PostGrado = document.getElementById('PGInstitucion').value
                  var InicioPostGrado = document.getElementById('PGFechaInicio').value
                  var FinalioPostGrado = document.getElementById('PGFechaSalida').value
                  var TituloPostGrado = document.getElementById('PGTitulo').value
                  var Maestria = document.getElementById('MInstitucion').value
                  var InicioMaestria = document.getElementById('MFechaInicio').value
                  var FinalioMaestria = document.getElementById('MFechaSalida').value
                  var TituloMaestria = document.getElementById('MTitulo').value
                  var Tecnico = document.getElementById('TInstitucion').value
                  var InicioTecnico = document.getElementById('TFechaInicio').value
                  var FinalioTecnico = document.getElementById('TFechaSalida').value
                  var TituloTecnico = document.getElementById('TTitulo').value

                  //Informacion Complementaria
                  var Equipos = checkbox('Equipos')
                  Equipos = Equipos.toString()
                  var OtrosEquipos = saberValor(document.querySelectorAll('input[name="EquiposOtros"]:checked'))
                  var Idioma = document.getElementById('Idiomas').value
                  var Deporte = saberValor(document.querySelectorAll('input[name="Deporte"]:checked'))
                  var Familiares = saberValor(document.querySelectorAll('input[name="Familia"]:checked'))
                  var Trabajo = saberValor(document.querySelectorAll('input[name="EUEmpleado"]:checked'))
                  var ExplicacionTrabajo = document.getElementById('ExplicacionTrabajo').value
                  var InsitucionLabora = document.getElementById('InstitucionTrabajo').value

                  //Uso Exclusivo
                  var Estatus = checkbox("Estatus")
                  Estatus = Estatus.toString()
                  var Observaciones = document.getElementById('Observaciones').value
                  var Entrevistador = document.getElementById('Entrevistador').value
                  var Cargo = document.getElementById('Cargo').value

                  axios.post(url + '/MonitoreoSolicitud/Post', {
                        Nombres: Nombres,
                        Apellidos: Apellidos,
                        Cedula: Cedula,
                        FechaNacimiento: FechaNacimiento,
                        Nacionalidad: Nacionalidad,
                        LugarNacimiento: LugarNacimiento,
                        Direccion: Direccion,
                        Telefono: Telefono,
                        Correo: Correo,
                        EstadoCivil: EstadoCivil,
                        Vehiculo: Vehiculo,
                        LicenciaC: LicenciaC,
                        ARS: ARS,
                        ARSP: ARSP,
                        AFPP: AFPP,
                        AFP: AFP,
                        PuestoSolicitado: PuestoSolicitado,
                        Conyuge: Conyuge,
                        NacimientoConyuge: NacimientoConyugue,
                        TrabajaConyuge: TrabajaConyuge,
                        DondeConyuge: DondeConyuge,
                        NombrePadre: NombrePadre,
                        NacimientoPadre: NacimientoPadre,
                        TelefonoPadre: TelefonoPadre,
                        NombreMadre: NombreMadre,
                        NacimientoMadre: NacimientoMadre,
                        TelefonoMadre: TelefonoMadre,
                        NombreHijo1: NombreHijo1,
                        NacimientoHijo1: NacimientoHijo1,
                        TelefonoHijo1: TelefonoHijo1,
                        NombreHijo2: NombreHijo2,
                        NacimientoHijo2: NacimientoHijo2,
                        TelefonoHijo2: TelefonoHijo2,
                        Empresa1: Empresa1,
                        SueldoEmpresa1: SueldoEmpresa1,
                        TelefonoEmpresa1: TelefonoEmpresa1,
                        DireccionEmpresa1: DireccionEmpresa1,
                        SupervisorEmpresa1: SupervisorEmpresa1,
                        Empresa2: Empresa2,
                        SueldoEmpresa2: SueldoEmpresa2,
                        TelefonoEmpresa2: TelefonoEmpresa2,
                        DireccionEmpresa2: DireccionEmpresa2,
                        SupervisorEmpresa2: SupervisorEmpresa2,
                        Persona1: Persona1C,
                        Telefono1: Telefono1C,
                        Parentesco1C: Parentesco1C,
                        Direccion1C: Direccion1C,
                        Persona2: Persona2C,
                        Telefono2: Telefono2C,
                        Parentesco2C: Parentesco2C,
                        Direccion2C: Direccion2C,
                        Persona3: Persona3C,
                        Telefono3: Telefono3C,
                        Parentesco3C: Parentesco3C,
                        Direccion3C: Direccion3C,
                        Primaria: Primaria,
                        InicioPrimaria: InicioPrimaria,
                        FinalioPrimaria: FinalioPrimaria,
                        TituloPrimaria: TituloPrimaria,
                        Secundaria: Secundaria,
                        InicioSecundaria: InicioSecundaria,
                        FinalioSecundaria: FinalioSecundaria,
                        TituloSecundaria: TituloSecundaria,
                        Universitaria: Universitaria,
                        InicioUniversitaria: InicioUniversitaria,
                        FinalioUniversitaria: FinalioUniversitaria,
                        TituloUniversitaria: TituloUniversitaria,
                        PostGrado: PostGrado,
                        InicioPostGrado: InicioPostGrado,
                        FinalioPostGrado: FinalioPostGrado,
                        TituloPostGrado: TituloPostGrado,
                        Maestria: Maestria,
                        InicioMaestria: InicioMaestria,
                        FinalioMaestria: FinalioMaestria,
                        TituloMaestria: TituloMaestria,
                        Tecnico: Tecnico,
                        InicioTecnico: InicioTecnico,
                        FinalioTecnico: FinalioTecnico,
                        TituloTecnico: TituloTecnico,
                        Equipos: Equipos,
                        OtrosEquipos: OtrosEquipos,
                        Idiomas: Idioma,
                        Deporte: Deporte,
                        Familiares: Familiares,
                        Trabajo: Trabajo,
                        ExplicacionTrabajo: ExplicacionTrabajo,
                        InsitucionLabora: InsitucionLabora,
                        Estatus: Estatus,
                        Entrevistador: Entrevistador,
                        Cargo: Cargo,
                        Observaciones: Observaciones,
                        Usuario: localStorage.getItem('User'),
                        Fehca: new Date()
                  }).then(function (response) {
                        //Datos Personales 
                        axios.put(url + '/DatosPersonales/Put/' + Id, {
                              ID: Id,
                              Nombres: Nombres,
                              Apellidos: Apellidos,
                              Cedula: Cedula,
                              FechaNacimiento: FechaNacimiento,
                              Nacionalidad: Nacionalidad,
                              LugarNacimiento: LugarNacimiento,
                              Direccion: Direccion,
                              Telefono: Telefono,
                              Correo: Correo,
                              EstadoCivil: EstadoCivil,
                              Vehiculo: Vehiculo,
                              LicenciaC: LicenciaC,
                              ARS: ARS,
                              ARSP: ARSP,
                              AFPP: AFPP,
                              AFP: AFP,
                              PuestoSolicitado: PuestoSolicitado,
                        }).then(function (response) {
                              //Composicion Familiar 
                              axios.put(url + '/ComposicionFamiliar/Put/' + Id, {
                                    ID: IdComposicionFamiliar,
                                    Conyuge: Conyuge,
                                    NacimientoConyuge: NacimientoConyugue,
                                    TrabajaConyuge: TrabajaConyuge,
                                    DondeConyuge: DondeConyuge,
                                    NombrePadre: NombrePadre,
                                    NacimientoPadre: NacimientoPadre,
                                    TelefonoPadre: TelefonoPadre,
                                    NombreMadre: NombreMadre,
                                    NacimientoMadre: NacimientoMadre,
                                    TelefonoMadre: TelefonoMadre,
                                    NombreHijo1: NombreHijo1,
                                    NacimientoHijo1: NacimientoHijo1,
                                    TelefonoHijo1: TelefonoHijo1,
                                    NombreHijo2: NombreHijo2,
                                    NacimientoHijo2: NacimientoHijo2,
                                    TelefonoHijo2: TelefonoHijo2,
                                    IdDatosPersonales: Id,
                              }).then(function (response) {
                                    //Experiencia Trabajo
                                    axios.put(url + '/ExperienciaTrabajo/Put/' + Id, {
                                          ID: IdExperienciaTrabajo,
                                          IdDatosPersonales: Id,
                                          Empresa1: Empresa1,
                                          SueldoEmpresa1: SueldoEmpresa1,
                                          TelefonoEmpresa1: TelefonoEmpresa1,
                                          DireccionEmpresa1: DireccionEmpresa1,
                                          SupervisorEmpresa1: SupervisorEmpresa1,
                                          Empresa2: Empresa2,
                                          SueldoEmpresa2: SueldoEmpresa2,
                                          TelefonoEmpresa2: TelefonoEmpresa2,
                                          DireccionEmpresa2: DireccionEmpresa2,
                                          SupervisorEmpresa2: SupervisorEmpresa2
                                    }).then(function (response) {
                                          //Caso Emergencia
                                          axios.put(url + '/CasoEmergencia/Put/' + Id, {
                                                ID: IdCasoEmeregencia,
                                                IdDatosPersonales: Id,
                                                Persona1: Persona1C,
                                                Telefono1: Telefono1C,
                                                Parentesco1C: Parentesco1C,
                                                Direccion1C: Direccion1C,
                                                Persona2: Persona2C,
                                                Telefono2: Telefono2C,
                                                Parentesco2C: Parentesco2C,
                                                Direccion2C: Direccion2C,
                                                Persona3: Persona3C,
                                                Telefono3: Telefono3C,
                                                Parentesco3C: Parentesco3C,
                                                Direccion3C: Direccion3C,
                                          }).then(function (response) {
                                                //Educacion
                                                axios.put(url + '/Educacion/Put/' + Id, {
                                                      ID: IdEducacion,
                                                      IdDatosPersonales: Id,
                                                      Primaria: Primaria,
                                                      InicioPrimaria: InicioPrimaria,
                                                      FinalioPrimaria: FinalioPrimaria,
                                                      TituloPrimaria: TituloPrimaria,
                                                      Secundaria: Secundaria,
                                                      InicioSecundaria: InicioSecundaria,
                                                      FinalioSecundaria: FinalioSecundaria,
                                                      TituloSecundaria: TituloSecundaria,
                                                      Universitaria: Universitaria,
                                                      InicioUniversitaria: InicioUniversitaria,
                                                      FinalioUniversitaria: FinalioUniversitaria,
                                                      TituloUniversitaria: TituloUniversitaria,
                                                      PostGrado: PostGrado,
                                                      InicioPostGrado: InicioPostGrado,
                                                      FinalioPostGrado: FinalioPostGrado,
                                                      TituloPostGrado: TituloPostGrado,
                                                      Maestria: Maestria,
                                                      InicioMaestria: InicioMaestria,
                                                      FinalioMaestria: FinalioMaestria,
                                                      TituloMaestria: TituloMaestria,
                                                      Tecnico: Tecnico,
                                                      InicioTecnico: InicioTecnico,
                                                      FinalioTecnico: FinalioTecnico,
                                                      TituloTecnico: TituloTecnico
                                                }).then(function (response) {
                                                      //Informacion Complementaria
                                                      axios.put(url + '/InformacionComplementaria/Put/' + Id, {
                                                            IdDatosPersonales: Id,
                                                            ID: IdInformacionComplementaria,
                                                            Equipos: Equipos,
                                                            OtrosEquipos: OtrosEquipos,
                                                            Idiomas: Idioma,
                                                            Deporte: Deporte,
                                                            Familiares: Familiares,
                                                            Trabajo: Trabajo,
                                                            ExplicacionTrabajo: ExplicacionTrabajo,
                                                            InsitucionLabora: InsitucionLabora
                                                      }).then(function (response) {
                                                            //Uso Exclusivo
                                                            axios.put(url + '/UsoExclusivo/Put/' + Id, {
                                                                  IdDatosPersonales: Id,
                                                                  ID: IdUsoExclusivo,
                                                                  Estatus: Estatus,
                                                                  Entrevistador: Entrevistador,
                                                                  Cargo: Cargo,
                                                                  Observaciones: Observaciones
                                                            }).then(function (response) {
                                                                  refreshTable('table', url + '/DatosPersonales/Get')
                                                                  $('#detailsSolicitud').modal('hide');
                                                                  swal({
                                                                        title: "Solicitud de Empleo Editada",
                                                                        text: 'La Solicitud fue Editada Exitosamente',
                                                                        icon: "success",
                                                                        buttons: false,
                                                                        timer: 2000
                                                                  });
                                                                  limpiar()
                                                            }).catch(function (error) {
                                                                  if (error.response) {
                                                                        swal({
                                                                              title: "Error de Connection",
                                                                              text: "Contactarse con Mesa de Ayuda",
                                                                              icon: "error",
                                                                        });
                                                                  }
                                                            });
                                                      }).catch(function (error) {
                                                            if (error.response) {
                                                                  swal({
                                                                        title: "Error de Connection",
                                                                        text: "Contactarse con Mesa de Ayuda",
                                                                        icon: "error",
                                                                  });
                                                            }
                                                      });

                                                }).catch(function (error) {
                                                      if (error.response) {
                                                            swal({
                                                                  title: "Error de Connection",
                                                                  text: "Contactarse con Mesa de Ayuda",
                                                                  icon: "error",
                                                            });
                                                      }
                                                });


                                          }).catch(function (error) {
                                                if (error.response) {
                                                      swal({
                                                            title: "Error de Connection",
                                                            text: "Contactarse con Mesa de Ayuda",
                                                            icon: "error",
                                                      });
                                                }
                                          });


                                    }).catch(function (error) {
                                          if (error.response) {
                                                swal({
                                                      title: "Error de Connection",
                                                      text: "Contactarse con Mesa de Ayuda",
                                                      icon: "error",
                                                });
                                          }
                                    });
                              }).catch(function (error) {
                                    if (error.response) {
                                          swal({
                                                title: "Error de Connection",
                                                text: "Contactarse con Mesa de Ayuda",
                                                icon: "error",
                                          });
                                    }
                              });

                        }).catch(function (error) {
                              if (error.response) {
                                    swal({
                                          title: "Error de Connection",
                                          text: "Contactarse con Mesa de Ayuda",
                                          icon: "error",
                                    });
                              }
                        });
                  }).catch(function (error) {
                        if (error.response) {
                              swal({
                                    title: "Error de Connection",
                                    text: "Contactarse con Mesa de Ayuda",
                                    icon: "error",
                              });
                        }
                  });

            }
            break;
}