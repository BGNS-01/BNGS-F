switch (user) {
      case user = null:
            window.location.replace('index.html')
            break;
      default:
            security()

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

            //Saber valor del CheckBox
            function checkbox(name) {
                  const checkboxes = document.querySelectorAll(`input[name="${name}"]:checked`);
                  let values = [];
                  checkboxes.forEach((checkbox) => {
                        values.push(checkbox.value);
                  });
                  return values;
            }

            //Guardar Datos 
            function guardar() {
                  //Datos Personales 
                  var Id = 0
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
                  var Entrevistador = document.getElementById('Entrevistado').value
                  var Cargo = document.getElementById('Cargo').value

                  switch (Nombres, Apellidos, Cedula, true) {
                        case Nombres == "" || Apellidos == "" || Cedula == "":
                              swal({
                                    title: "Campo Vacío",
                                    text: "Debe rellenar los Campos Vacíos para continuar",
                                    icon: "warning",
                              });
                              break;
                        default:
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
                                    axios.post(url + '/DatosPersonales/Post', {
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
                                          Id = response.data.id
                                          //Composicion Familiar 
                                          axios.post(url + '/ComposicionFamiliar/Post', {
                                                IdDatosPersonales: Id,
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
                                          }).then(function (response) {
                                                //Experiencia Trabajo
                                                axios.post(url + '/ExperienciaTrabajo/Post', {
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
                                                      axios.post(url + '/CasoEmergencia/Post', {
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
                                                            axios.post(url + '/Educacion/Post', {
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
                                                                  axios.post(url + '/InformacionComplementaria/Post', {
                                                                        IdDatosPersonales: Id,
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
                                                                        axios.post(url + '/UsoExclusivo/Post', {
                                                                              IdDatosPersonales: Id,
                                                                              Estatus: Estatus,
                                                                              Entrevistador: Entrevistador,
                                                                              Cargo: Cargo,
                                                                              Observaciones: Observaciones
                                                                        }).then(function (response) {
                                                                              window.location.replace('listaSolicitud.html')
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
                              break;

                  }

            }

            break;
}