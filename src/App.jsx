import React, { useState, useRef } from "react";
import Print from "./print";

const App = () => {
  const [aluno, setAluno] = useState({
    nome: "",
    inep: "",
    dataNascimento: "",
    municipio: "",
    estado: "",
    mae: "",
    pai: "",
  });

  const [anosRegulares, setAnosRegulares] = useState([]);
  const [anosEja, setAnosEja] = useState([]);

  const [titulosExtras, setTitulosExtras] = useState({
    disc1: "---",
    disc2: "---",
  });

  const inputsRefs = useRef({});

  const notasPadrao = {
    poli: "---",
    port: "---",
    mat: "---",
    cienc: "---",
    hist: "---",
    geog: "---",
    arte: "---",
    relig: "---",
    edFis: "---",
    ingl: "---",
    edMus: "---",
    estSoc: "---",
    extra1: "---",
    extra2: "---",
  };

  const chavesDisciplinas = Object.keys(notasPadrao);

  const adicionarRegular = () => {
    const novaSerie = `${anosRegulares.length + 1}º`;
    setAnosRegulares([
      ...anosRegulares,
      {
        id: Date.now(),
        tipo: "REGULAR",
        serie: novaSerie,
        anoLetivo: "2026",
        escola: "ESCOLA MUNICIPAL JOSÉ BARRETO DE ARAÚJO",
        local: "COELHO NETO - MA",
        notas: { ...notasPadrao },
        diasLetivos: "200",
        cargaHoraria: "800",
        situacao: "AP",
      },
    ]);
  };

  const adicionarEja = () => {
    const totalEja = anosEja.length;
    if (totalEja >= 5) {
      alert("A estrutura máxima da EJA (Etapas I a V) já foi atingida.");
      return;
    }

    let nivel = "NÍVEL I";
    let etapa = "ETAPA I";

    if (totalEja === 1) {
      nivel = "NÍVEL I";
      etapa = "ETAPA II";
    } else if (totalEja === 2) {
      nivel = "NÍVEL I";
      etapa = "ETAPA III";
    } else if (totalEja === 3) {
      nivel = "NÍVEL II";
      etapa = "ETAPA IV";
    } else if (totalEja === 4) {
      nivel = "NÍVEL II";
      etapa = "ETAPA V";
    }

    setAnosEja([
      ...anosEja,
      {
        id: Date.now(),
        tipo: "EJA",
        nivel: nivel,
        serie: etapa,
        anoLetivo: "2026",
        escola: "ESCOLA MUNICIPAL JOSÉ BARRETO DE ARAÚJO",
        local: "COELHO NETO - MA",
        notas: { ...notasPadrao },
        diasLetivos: "200",
        cargaHoraria: "800",
        situacao: "AP",
      },
    ]);
  };

  const removerRegistro = (id, tipo) => {
    if (tipo === "REGULAR") {
      setAnosRegulares(anosRegulares.filter((item) => item.id !== id));
    } else {
      setAnosEja(anosEja.filter((item) => item.id !== id));
    }
  };

  const atualizarItemGeral = (id, tipo, campo, valor) => {
    if (tipo === "REGULAR") {
      setAnosRegulares(
        anosRegulares.map((item) =>
          item.id === id ? { ...item, [campo]: valor } : item,
        ),
      );
    } else {
      setAnosEja(
        anosEja.map((item) =>
          item.id === id ? { ...item, [campo]: valor } : item,
        ),
      );
    }
  };

  const atualizarNota = (id, tipo, disciplina, valor) => {
    if (tipo === "REGULAR") {
      setAnosRegulares(
        anosRegulares.map((item) => {
          if (item.id === id) {
            return { ...item, notas: { ...item.notas, [disciplina]: valor } };
          }
          return item;
        }),
      );
    } else {
      setAnosEja(
        anosEja.map((item) => {
          if (item.id === id) {
            return { ...item, notas: { ...item.notas, [disciplina]: valor } };
          }
          return item;
        }),
      );
    }
  };

  const handleFocusNota = (id, tipo, disciplina, valorAtual) => {
    if (valorAtual === "---") {
      atualizarNota(id, tipo, disciplina, "");
    }
  };

  const handleBlurNota = (id, tipo, disciplina, valorOriginal) => {
    if (valorOriginal.trim() === "" || valorOriginal.includes("-")) {
      atualizarNota(id, tipo, disciplina, "---");
      return;
    }

    let valorNumerico = valorOriginal.replace(",", ".");
    if (!isNaN(valorNumerico)) {
      const valorFormatado = parseFloat(valorNumerico)
        .toFixed(1)
        .replace(".", ",");
      atualizarNota(id, tipo, disciplina, valorFormatado);
    } else {
      atualizarNota(id, tipo, disciplina, "---");
    }
  };

  const handleFocusExtra = (campo) => {
    if (titulosExtras[campo] === "---") {
      setTitulosExtras({ ...titulosExtras, [campo]: "" });
    }
  };

  const handleBlurExtra = (campo) => {
    if (
      titulosExtras[campo].trim() === "" ||
      titulosExtras[campo].includes("-")
    ) {
      setTitulosExtras({ ...titulosExtras, [campo]: "---" });
    }
  };

  const obterOrdemCampos = () => {
    const ordem = [
      "aluno-nome",
      "aluno-inep",
      "aluno-dataNascimento",
      "aluno-municipio",
      "aluno-estado",
      "aluno-mae",
      "aluno-pai",
      "extra-disc1",
      "extra-disc2",
    ];

    anosRegulares.forEach((item) => {
      ordem.push(`reg-${item.id}-serie`);
      chavesDisciplinas.forEach((disc) => {
        ordem.push(`reg-${item.id}-nota-${disc}`);
      });
      ordem.push(`reg-${item.id}-diasLetivos`);
      ordem.push(`reg-${item.id}-cargaHoraria`);
      ordem.push(`reg-${item.id}-situacao`);
      ordem.push(`reg-${item.id}-escola`);
      ordem.push(`reg-${item.id}-local`);
      ordem.push(`reg-${item.id}-anoLetivo`);
    });

    anosEja.forEach((item) => {
      ordem.push(`eja-${item.id}-serie`);
      chavesDisciplinas.forEach((disc) => {
        ordem.push(`eja-${item.id}-nota-${disc}`);
      });
      ordem.push(`eja-${item.id}-diasLetivos`);
      ordem.push(`eja-${item.id}-cargaHoraria`);
      ordem.push(`eja-${item.id}-situacao`);
      ordem.push(`eja-${item.id}-escola`);
      ordem.push(`eja-${item.id}-local`);
      ordem.push(`eja-${item.id}-anoLetivo`);
    });

    return ordem;
  };

  const focarProximoInput = (chaveAtual) => {
    const ordemCampos = obterOrdemCampos();
    const currentIndex = ordemCampos.indexOf(chaveAtual);
    if (currentIndex !== -1 && currentIndex + 1 < ordemCampos.length) {
      const proximoEl = inputsRefs.current[ordemCampos[currentIndex + 1]];
      if (proximoEl) {
        proximoEl.focus();
        if (proximoEl.select) proximoEl.select();
      }
    }
  };

  const focarAnteriorInput = (chaveAtual) => {
    const ordemCampos = obterOrdemCampos();
    const currentIndex = ordemCampos.indexOf(chaveAtual);
    if (currentIndex > 0) {
      const anteriorEl = inputsRefs.current[ordemCampos[currentIndex - 1]];
      if (anteriorEl) {
        anteriorEl.focus();
        if (anteriorEl.select) anteriorEl.select();
      }
    }
  };

  const handleKeyDownUniversal = (e, chaveUnica) => {
    if (e.key === "Enter" || e.key === "ArrowRight") {
      e.preventDefault();
      focarProximoInput(chaveUnica);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      focarAnteriorInput(chaveUnica);
    }
  };

  return (
    <div>
      {/* ================= FORMULÁRIO (TELA) ================= */}
      <div className="area-formulario form-container">
        <h1 className="titulo-form">Emissor de Histórico Escolar</h1>

        <h3 className="secao-titulo">Dados do Aluno</h3>
        <div className="grid-2" style={{ marginBottom: "10px" }}>
          <input
            ref={(el) => (inputsRefs.current["aluno-nome"] = el)}
            className="input-padrao"
            placeholder="NOME DO ALUNO(A)"
            style={{ textTransform: "uppercase" }}
            value={aluno.nome}
            onChange={(e) =>
              setAluno({ ...aluno, nome: e.target.value.toUpperCase() })
            }
            onKeyDown={(e) => handleKeyDownUniversal(e, "aluno-nome")}
          />
          <input
            ref={(el) => (inputsRefs.current["aluno-inep"] = el)}
            className="input-padrao"
            placeholder="INEP DO ALUNO (APENAS NÚMEROS)"
            value={aluno.inep}
            onChange={(e) => {
              const apenasNumeros = e.target.value.replace(/\D/g, "");
              setAluno({ ...aluno, inep: apenasNumeros });
            }}
            onKeyDown={(e) => handleKeyDownUniversal(e, "aluno-inep")}
          />
        </div>
        <div className="grid-3" style={{ marginBottom: "10px" }}>
          <input
            ref={(el) => (inputsRefs.current["aluno-dataNascimento"] = el)}
            className="input-padrao"
            type="date"
            value={aluno.dataNascimento}
            onChange={(e) =>
              setAluno({ ...aluno, dataNascimento: e.target.value })
            }
            onKeyDown={(e) => handleKeyDownUniversal(e, "aluno-dataNascimento")}
          />
          <input
            ref={(el) => (inputsRefs.current["aluno-municipio"] = el)}
            className="input-padrao"
            placeholder="MUNICÍPIO DE NASC."
            style={{ textTransform: "uppercase" }}
            value={aluno.municipio}
            onChange={(e) =>
              setAluno({ ...aluno, municipio: e.target.value.toUpperCase() })
            }
            onKeyDown={(e) => handleKeyDownUniversal(e, "aluno-municipio")}
          />
          <input
            ref={(el) => (inputsRefs.current["aluno-estado"] = el)}
            className="input-padrao"
            placeholder="ESTADO (EX: MARANHÃO)"
            style={{ textTransform: "uppercase" }}
            value={aluno.estado}
            onChange={(e) =>
              setAluno({ ...aluno, estado: e.target.value.toUpperCase() })
            }
            onKeyDown={(e) => handleKeyDownUniversal(e, "aluno-estado")}
          />
        </div>
        <div className="grid-2">
          <input
            ref={(el) => (inputsRefs.current["aluno-mae"] = el)}
            className="input-padrao"
            placeholder="NOME DA MÃE"
            style={{ textTransform: "uppercase" }}
            value={aluno.mae}
            onChange={(e) =>
              setAluno({ ...aluno, mae: e.target.value.toUpperCase() })
            }
            onKeyDown={(e) => handleKeyDownUniversal(e, "aluno-mae")}
          />
          <input
            ref={(el) => (inputsRefs.current["aluno-pai"] = el)}
            className="input-padrao"
            placeholder="NOME DO PAI"
            style={{ textTransform: "uppercase" }}
            value={aluno.pai}
            onChange={(e) =>
              setAluno({ ...aluno, pai: e.target.value.toUpperCase() })
            }
            onKeyDown={(e) => handleKeyDownUniversal(e, "aluno-pai")}
          />
        </div>

        {/* ================= BLOCO 1: ENSINO REGULAR ================= */}
        <div className="bloco-secao-titulo">
          ENSINO FUNDAMENTAL DE 9 ANOS - ENSINO REGULAR
        </div>
        <table className="tabela-formulario">
          <thead>
            <tr>
              <th
                rowSpan="2"
                style={{ width: "70px" }}
                className="texto-vertical"
              >
                SÉRIE
              </th>
              <th colSpan="14" className="th-disciplinas-principal">
                DISCIPLINAS
              </th>
              <th rowSpan="2" className="texto-vertical">
                DIAS LETIVOS
              </th>
              <th rowSpan="2" className="texto-vertical">
                CARGA HORÁRIA
              </th>
              <th rowSpan="2" className="texto-vertical">
                SITUAÇÃO FINAL
              </th>
              <th rowSpan="2" style={{ width: "60px" }}>
                AÇÃO
              </th>
            </tr>
            <tr>
              <th className="texto-vertical">POLIVALÊNCIA</th>
              <th className="texto-vertical">LÍNG. PORTUGUESA</th>
              <th className="texto-vertical">MATEMÁTICA</th>
              <th className="texto-vertical">CIÊNCIAS</th>
              <th className="texto-vertical">HISTÓRIA</th>
              <th className="texto-vertical">GEOGRAFIA</th>
              <th className="texto-vertical">ARTE</th>
              <th className="texto-vertical">ENSINO RELIGIOSO</th>
              <th className="texto-vertical">EDUCAÇÃO FÍSICA</th>
              <th className="texto-vertical">L. ESTRANG. INGLÊS</th>
              <th className="texto-vertical">EDUCAÇÃO MUSICAL</th>
              <th className="texto-vertical">ESTUDOS SOCIAIS</th>
              <th style={{ padding: 0 }}>
                <input
                  ref={(el) => (inputsRefs.current["extra-disc1"] = el)}
                  className="input-texto-cabecalho"
                  value={titulosExtras.disc1}
                  onFocus={() => handleFocusExtra("disc1")}
                  onChange={(e) =>
                    setTitulosExtras({
                      ...titulosExtras,
                      disc1: e.target.value.toUpperCase(),
                    })
                  }
                  onBlur={() => handleBlurExtra("disc1")}
                  onKeyDown={(e) => handleKeyDownUniversal(e, "extra-disc1")}
                />
              </th>
              <th style={{ padding: 0 }}>
                <input
                  ref={(el) => (inputsRefs.current["extra-disc2"] = el)}
                  className="input-texto-cabecalho"
                  value={titulosExtras.disc2}
                  onFocus={() => handleFocusExtra("disc2")}
                  onChange={(e) =>
                    setTitulosExtras({
                      ...titulosExtras,
                      disc2: e.target.value.toUpperCase(),
                    })
                  }
                  onBlur={() => handleBlurExtra("disc2")}
                  onKeyDown={(e) => handleKeyDownUniversal(e, "extra-disc2")}
                />
              </th>
            </tr>
          </thead>
          <tbody>
            <tr className="tr-espaco">
              <td colSpan="19"></td>
            </tr>
            {anosRegulares.length === 0 ? (
              <tr>
                <td
                  colSpan="19"
                  style={{
                    padding: "15px",
                    color: "#64748b",
                    fontStyle: "italic",
                  }}
                >
                  Nenhum ano regular adicionado. Clique no botão ao lado para
                  adicionar.
                </td>
              </tr>
            ) : (
              anosRegulares.map((item) => {
                const chaveUnicaSerie = `reg-${item.id}-serie`;
                return (
                  <React.Fragment key={item.id}>
                    <tr>
                      <td
                        rowSpan="2"
                        style={{
                          verticalAlign: "middle",
                          backgroundColor: "#e2e8f0",
                          fontSize: "11px",
                          fontWeight: "bold",
                        }}
                      >
                        <input
                          ref={(el) =>
                            (inputsRefs.current[chaveUnicaSerie] = el)
                          }
                          className="input-nota"
                          style={{ fontWeight: "bold", fontSize: "14px" }}
                          value={item.serie}
                          onChange={(e) =>
                            atualizarItemGeral(
                              item.id,
                              "REGULAR",
                              "serie",
                              e.target.value,
                            )
                          }
                          onKeyDown={(e) =>
                            handleKeyDownUniversal(e, chaveUnicaSerie)
                          }
                        />
                      </td>
                      {chavesDisciplinas.map((disciplina) => {
                        const chaveNota = `reg-${item.id}-nota-${disciplina}`;
                        return (
                          <td key={disciplina}>
                            <input
                              ref={(el) => (inputsRefs.current[chaveNota] = el)}
                              className="input-nota"
                              value={item.notas[disciplina]}
                              onFocus={() =>
                                handleFocusNota(
                                  item.id,
                                  "REGULAR",
                                  disciplina,
                                  item.notas[disciplina],
                                )
                              }
                              onChange={(e) =>
                                atualizarNota(
                                  item.id,
                                  "REGULAR",
                                  disciplina,
                                  e.target.value,
                                )
                              }
                              onBlur={() =>
                                handleBlurNota(
                                  item.id,
                                  "REGULAR",
                                  disciplina,
                                  item.notas[disciplina],
                                )
                              }
                              onKeyDown={(e) =>
                                handleKeyDownUniversal(e, chaveNota)
                              }
                            />
                          </td>
                        );
                      })}
                      <td>
                        <input
                          ref={(el) =>
                            (inputsRefs.current[`reg-${item.id}-diasLetivos`] =
                              el)
                          }
                          className="input-nota"
                          value={item.diasLetivos}
                          onChange={(e) =>
                            atualizarItemGeral(
                              item.id,
                              "REGULAR",
                              "diasLetivos",
                              e.target.value,
                            )
                          }
                          onKeyDown={(e) =>
                            handleKeyDownUniversal(
                              e,
                              `reg-${item.id}-diasLetivos`,
                            )
                          }
                        />
                      </td>
                      <td>
                        <input
                          ref={(el) =>
                            (inputsRefs.current[`reg-${item.id}-cargaHoraria`] =
                              el)
                          }
                          className="input-nota"
                          value={item.cargaHoraria}
                          onChange={(e) =>
                            atualizarItemGeral(
                              item.id,
                              "REGULAR",
                              "cargaHoraria",
                              e.target.value,
                            )
                          }
                          onKeyDown={(e) =>
                            handleKeyDownUniversal(
                              e,
                              `reg-${item.id}-cargaHoraria`,
                            )
                          }
                        />
                      </td>
                      <td>
                        <input
                          ref={(el) =>
                            (inputsRefs.current[`reg-${item.id}-situacao`] = el)
                          }
                          className="input-nota"
                          style={{ fontWeight: "bold" }}
                          value={item.situacao}
                          onChange={(e) =>
                            atualizarItemGeral(
                              item.id,
                              "REGULAR",
                              "situacao",
                              e.target.value.toUpperCase(),
                            )
                          }
                          onKeyDown={(e) =>
                            handleKeyDownUniversal(e, `reg-${item.id}-situacao`)
                          }
                        />
                      </td>
                      <td rowSpan="2" style={{ verticalAlign: "middle" }}>
                        <button
                          className="btn-remove"
                          onClick={() => removerRegistro(item.id, "REGULAR")}
                        >
                          Excluir
                        </button>
                      </td>
                    </tr>
                    <tr className="linha-estabelecimento-tela">
                      <td colSpan="17">
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "15px",
                          }}
                        >
                          <div style={{ flexGrow: 3 }}>
                            <b>Estabelecimento:</b>
                            <input
                              ref={(el) =>
                                (inputsRefs.current[`reg-${item.id}-escola`] =
                                  el)
                              }
                              className="input-texto-linha"
                              style={{
                                width: "70%",
                                textTransform: "uppercase",
                              }}
                              value={item.escola}
                              onChange={(e) =>
                                atualizarItemGeral(
                                  item.id,
                                  "REGULAR",
                                  "escola",
                                  e.target.value.toUpperCase(),
                                )
                              }
                              onKeyDown={(e) =>
                                handleKeyDownUniversal(
                                  e,
                                  `reg-${item.id}-escola`,
                                )
                              }
                            />
                          </div>
                          <div style={{ flexGrow: 2 }}>
                            <b>Local:</b>
                            <input
                              ref={(el) =>
                                (inputsRefs.current[`reg-${item.id}-local`] =
                                  el)
                              }
                              className="input-texto-linha"
                              style={{
                                width: "70%",
                                textTransform: "uppercase",
                              }}
                              value={item.local}
                              onChange={(e) =>
                                atualizarItemGeral(
                                  item.id,
                                  "REGULAR",
                                  "local",
                                  e.target.value.toUpperCase(),
                                )
                              }
                              onKeyDown={(e) =>
                                handleKeyDownUniversal(
                                  e,
                                  `reg-${item.id}-local`,
                                )
                              }
                            />
                          </div>
                          <div style={{ flexGrow: 1 }}>
                            <b>Ano:</b>
                            <input
                              ref={(el) =>
                                (inputsRefs.current[
                                  `reg-${item.id}-anoLetivo`
                                ] = el)
                              }
                              className="input-texto-linha"
                              style={{ width: "50px" }}
                              value={item.anoLetivo}
                              onChange={(e) => {
                                const apenasNums = e.target.value.replace(
                                  /\D/g,
                                  "",
                                );
                                atualizarItemGeral(
                                  item.id,
                                  "REGULAR",
                                  "anoLetivo",
                                  apenasNums,
                                );
                              }}
                              onKeyDown={(e) =>
                                handleKeyDownUniversal(
                                  e,
                                  `reg-${item.id}-anoLetivo`,
                                )
                              }
                            />
                          </div>
                        </div>
                      </td>
                    </tr>
                    <tr className="tr-espaco">
                      <td colSpan="19"></td>
                    </tr>
                  </React.Fragment>
                );
              })
            )}
          </tbody>
        </table>

        {/* Botão Adicionar Regular alinhado à direita */}
        <div
          className="container-botao-adicionar"
          style={{
            justifyContent: "flex-end",
          }}
        >
          <button className="btn-add" onClick={adicionarRegular}>
            + Adicionar Ano (1º ao 9º)
          </button>
        </div>

        {/* ================= BLOCO 2: EJA ================= */}
        <div
          className="bloco-secao-titulo"
          style={{ backgroundColor: "#0c58f0" }}
        >
          EDUCAÇÃO DE JOVENS E ADULTOS - EJA
        </div>
        <table className="tabela-formulario">
          <tbody>
            <tr className="tr-espaco">
              <td colSpan="19"></td>
            </tr>
            {anosEja.length === 0 ? (
              <tr>
                <td
                  colSpan="19"
                  style={{
                    padding: "15px",
                    color: "#64748b",
                    fontStyle: "italic",
                  }}
                >
                  Nenhuma etapa da EJA adicionada. Clique no botão ao lado para
                  adicionar.
                </td>
              </tr>
            ) : (
              anosEja.map((item) => {
                const chaveUnicaSerie = `eja-${item.id}-serie`;
                return (
                  <React.Fragment key={item.id}>
                    <tr>
                      <td
                        rowSpan="2"
                        style={{
                          verticalAlign: "middle",
                          backgroundColor: "#e2e8f0",
                          fontSize: "11px",
                          fontWeight: "bold",
                        }}
                      >
                        <div style={{ lineHeight: "1.3" }}>
                          <span style={{ fontSize: "10px", color: "#475569" }}>
                            {item.nivel}
                          </span>
                          <br />
                          <input
                            ref={(el) =>
                              (inputsRefs.current[chaveUnicaSerie] = el)
                            }
                            className="input-nota"
                            style={{ fontWeight: "bold", fontSize: "11px" }}
                            value={item.serie}
                            onChange={(e) =>
                              atualizarItemGeral(
                                item.id,
                                "EJA",
                                "serie",
                                e.target.value,
                              )
                            }
                            onKeyDown={(e) =>
                              handleKeyDownUniversal(e, chaveUnicaSerie)
                            }
                          />
                        </div>
                      </td>
                      {chavesDisciplinas.map((disciplina) => {
                        const chaveNota = `eja-${item.id}-nota-${disciplina}`;
                        return (
                          <td key={disciplina}>
                            <input
                              ref={(el) => (inputsRefs.current[chaveNota] = el)}
                              className="input-nota"
                              value={item.notas[disciplina]}
                              onFocus={() =>
                                handleFocusNota(
                                  item.id,
                                  "EJA",
                                  disciplina,
                                  item.notas[disciplina],
                                )
                              }
                              onChange={(e) =>
                                atualizarNota(
                                  item.id,
                                  "EJA",
                                  disciplina,
                                  e.target.value,
                                )
                              }
                              onBlur={() =>
                                handleBlurNota(
                                  item.id,
                                  "EJA",
                                  disciplina,
                                  item.notas[disciplina],
                                )
                              }
                              onKeyDown={(e) =>
                                handleKeyDownUniversal(e, chaveNota)
                              }
                            />
                          </td>
                        );
                      })}
                      <td>
                        <input
                          ref={(el) =>
                            (inputsRefs.current[`eja-${item.id}-diasLetivos`] =
                              el)
                          }
                          className="input-nota"
                          value={item.diasLetivos}
                          onChange={(e) =>
                            atualizarItemGeral(
                              item.id,
                              "EJA",
                              "diasLetivos",
                              e.target.value,
                            )
                          }
                          onKeyDown={(e) =>
                            handleKeyDownUniversal(
                              e,
                              `eja-${item.id}-diasLetivos`,
                            )
                          }
                        />
                      </td>
                      <td>
                        <input
                          ref={(el) =>
                            (inputsRefs.current[`eja-${item.id}-cargaHoraria`] =
                              el)
                          }
                          className="input-nota"
                          value={item.cargaHoraria}
                          onChange={(e) =>
                            atualizarItemGeral(
                              item.id,
                              "EJA",
                              "cargaHoraria",
                              e.target.value,
                            )
                          }
                          onKeyDown={(e) =>
                            handleKeyDownUniversal(
                              e,
                              `eja-${item.id}-cargaHoraria`,
                            )
                          }
                        />
                      </td>
                      <td>
                        <input
                          ref={(el) =>
                            (inputsRefs.current[`eja-${item.id}-situacao`] = el)
                          }
                          className="input-nota"
                          style={{ fontWeight: "bold" }}
                          value={item.situacao}
                          onChange={(e) =>
                            atualizarItemGeral(
                              item.id,
                              "EJA",
                              "situacao",
                              e.target.value.toUpperCase(),
                            )
                          }
                          onKeyDown={(e) =>
                            handleKeyDownUniversal(e, `eja-${item.id}-situacao`)
                          }
                        />
                      </td>
                      <td rowSpan="2" style={{ verticalAlign: "middle" }}>
                        <button
                          className="btn-remove"
                          onClick={() => removerRegistro(item.id, "EJA")}
                        >
                          Excluir
                        </button>
                      </td>
                    </tr>
                    <tr className="linha-estabelecimento-tela">
                      <td colSpan="17">
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "15px",
                          }}
                        >
                          <div style={{ flexGrow: 3 }}>
                            <b>Estabelecimento:</b>
                            <input
                              ref={(el) =>
                                (inputsRefs.current[`eja-${item.id}-escola`] =
                                  el)
                              }
                              className="input-texto-linha"
                              style={{
                                width: "70%",
                                textTransform: "uppercase",
                              }}
                              value={item.escola}
                              onChange={(e) =>
                                atualizarItemGeral(
                                  item.id,
                                  "EJA",
                                  "escola",
                                  e.target.value.toUpperCase(),
                                )
                              }
                              onKeyDown={(e) =>
                                handleKeyDownUniversal(
                                  e,
                                  `eja-${item.id}-escola`,
                                )
                              }
                            />
                          </div>
                          <div style={{ flexGrow: 2 }}>
                            <b>Local:</b>
                            <input
                              ref={(el) =>
                                (inputsRefs.current[`eja-${item.id}-local`] =
                                  el)
                              }
                              className="input-texto-linha"
                              style={{
                                width: "70%",
                                textTransform: "uppercase",
                              }}
                              value={item.local}
                              onChange={(e) =>
                                atualizarItemGeral(
                                  item.id,
                                  "EJA",
                                  "local",
                                  e.target.value.toUpperCase(),
                                )
                              }
                              onKeyDown={(e) =>
                                handleKeyDownUniversal(
                                  e,
                                  `eja-${item.id}-local`,
                                )
                              }
                            />
                          </div>
                          <div style={{ flexGrow: 1 }}>
                            <b>Ano:</b>
                            <input
                              ref={(el) =>
                                (inputsRefs.current[
                                  `eja-${item.id}-anoLetivo`
                                ] = el)
                              }
                              className="input-texto-linha"
                              style={{ width: "50px" }}
                              value={item.anoLetivo}
                              onChange={(e) => {
                                const apenasNums = e.target.value.replace(
                                  /\D/g,
                                  "",
                                );
                                atualizarItemGeral(
                                  item.id,
                                  "EJA",
                                  "anoLetivo",
                                  apenasNums,
                                );
                              }}
                              onKeyDown={(e) =>
                                handleKeyDownUniversal(
                                  e,
                                  `eja-${item.id}-anoLetivo`,
                                )
                              }
                            />
                          </div>
                        </div>
                      </td>
                    </tr>
                    <tr className="tr-espaco">
                      <td colSpan="19"></td>
                    </tr>
                  </React.Fragment>
                );
              })
            )}
          </tbody>
        </table>

        {/* Botão Adicionar EJA alinhado à direita */}
        <div
          className="container-botao-adicionar"
          style={{ justifyContent: "flex-end", float: "right" }}
        >
          <button className="btn-add-eja" onClick={adicionarEja}>
            + Adicionar Etapa EJA
          </button>
        </div>

        <button className="btn-print" onClick={() => window.print()}>
          Imprimir / Exportar PDF Oficial
        </button>
      </div>

      {/* ================= DOCUMENTO FINAL (IMPRESSÃO PDF) ================= */}
      <Print
        aluno={aluno}
        anosRegulares={anosRegulares}
        anosEja={anosEja}
        chavesDisciplinas={chavesDisciplinas}
        titulosExtras={titulosExtras}
      />
    </div>
  );
};

export default App;
