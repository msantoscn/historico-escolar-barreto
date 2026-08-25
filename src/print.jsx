import React from "react";

const Print = ({
  aluno,
  anosRegulares,
  anosEja,
  chavesDisciplinas,
  titulosExtras,
}) => {
  return (
    <div
      className="documento-print"
      style={{ paddingTop: "4mm", paddingBottom: "4mm" }}
    >
      <div className="header-oficial">
        <div className="logo-placeholder">
          LOGO
          <br />
          PREFEITURA
        </div>
        <div className="header-texto">
          <h2>ESCOLA MUNICIPAL JOSÉ BARRETO DE ARAÚJO</h2>
          <p>INEP DA ESCOLA: 21153230</p>
          <p>ESTADO DO MARANHÃO | MUNICÍPIO DE COELHO NETO</p>
          <p>PREFEITURA MUNICIPAL | SECRETARIA MUNICIPAL DE EDUCAÇÃO</p>
        </div>
        <div className="logo-placeholder">
          LOGO
          <br />
          ESCOLA
        </div>
      </div>

      <div className="titulo-documento">
        HISTÓRICO ESCOLAR – ENSINO FUNDAMENTAL
      </div>

      <table className="tabela-aluno">
        <tbody>
          <tr>
            <td colSpan="2">
              <strong>Nome do Aluno (a):</strong> {aluno.nome}
            </td>
            <td colSpan="2">
              <strong>Inep do Aluno:</strong> {aluno.inep}
            </td>
          </tr>
          <tr>
            <td>
              <strong>Data de Nascimento:</strong> {aluno.dataNascimento}
            </td>
            <td>
              <strong>Município:</strong> {aluno.municipio}
            </td>
            <td colSpan="2">
              <strong>Estado:</strong> {aluno.estado}
            </td>
          </tr>
          <tr>
            <td rowSpan="2" style={{ verticalAlign: "top" }}>
              <strong>Filiação:</strong>
            </td>
            <td colSpan="3">
              <strong>Mãe:</strong> {aluno.mae}
            </td>
          </tr>
          <tr>
            <td colSpan="3">
              <strong>Pai:</strong> {aluno.pai}
            </td>
          </tr>
        </tbody>
      </table>

      {/* =========================================================
          BLOCO DE NOTAS ÚNICO
      ========================================================== */}
      {(anosRegulares.length > 0 || anosEja.length > 0) && (
        <div style={{ marginBottom: "8px" }}>
          {/* Título do Ensino Regular */}
          {anosRegulares.length > 0 && (
            <div
              className="secao-header-print"
              style={{
                backgroundColor: "#e5e7eb",
                fontWeight: "bold",
                fontSize: "13px",
                textAlign: "center",
                padding: "4px",
                border: "1px solid #000",
                borderBottom: "none",
              }}
            >
              ENSINO FUNDAMENTAL DE 9 ANOS - ENSINO REGULAR
            </div>
          )}

          {/* TABELA ÚNICA */}
          <table
            className="tabela-notas"
            style={{ marginBottom: 0, width: "100%", tableLayout: "fixed" }}
          >
            <thead>
              <tr>
                <th rowSpan="2" style={{ width: "8%" }}>
                  SÉRIE
                </th>
                <th
                  colSpan="14"
                  style={{
                    backgroundColor: "#cbd5e1",
                    fontSize: "10px",
                    fontWeight: "bold",
                  }}
                >
                  DISCIPLINAS
                </th>
                <th
                  rowSpan="2"
                  className="texto-vertical"
                  style={{ width: "5%" }}
                >
                  DIAS LETIVOS
                </th>
                <th
                  rowSpan="2"
                  className="texto-vertical"
                  style={{ width: "5%" }}
                >
                  CARGA HORÁRIA
                </th>
                <th
                  rowSpan="2"
                  className="texto-vertical"
                  style={{ width: "6%" }}
                >
                  SITUAÇÃO FINAL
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
                <th className="texto-vertical">{titulosExtras.disc1}</th>
                <th className="texto-vertical">{titulosExtras.disc2}</th>
              </tr>
            </thead>

            {/* CORPO DO ENSINO REGULAR */}
            {anosRegulares.length > 0 && (
              <tbody>
                {anosRegulares.map((ano) => (
                  <React.Fragment key={ano.id}>
                    <tr>
                      <td
                        rowSpan="2"
                        style={{
                          verticalAlign: "middle",
                          fontWeight: "bold",
                          fontSize: "10px",
                          textAlign: "center",
                        }}
                      >
                        {ano.serie}
                      </td>
                      {chavesDisciplinas.map((disc) => (
                        <td key={disc} style={{ textAlign: "center" }}>
                          {ano.notas[disc]}
                        </td>
                      ))}
                      <td style={{ textAlign: "center" }}>{ano.diasLetivos}</td>
                      <td style={{ textAlign: "center" }}>
                        {ano.cargaHoraria}
                      </td>
                      <td style={{ fontWeight: "bold", textAlign: "center" }}>
                        {ano.situacao}
                      </td>
                    </tr>

                    <tr className="linha-estabelecimento">
                      <td
                        colSpan="17"
                        style={{
                          padding: "2px 8px",
                          fontSize: "9.5px",
                          lineHeight: "1.3",
                        }}
                      >
                        <strong>Estabelecimento:</strong> {ano.escola}
                        &nbsp;&nbsp;&nbsp;&nbsp;|&nbsp;&nbsp;&nbsp;&nbsp;
                        <strong>Local:</strong> {ano.local}
                        &nbsp;&nbsp;&nbsp;&nbsp;|&nbsp;&nbsp;&nbsp;&nbsp;
                        <strong>Ano:</strong> {ano.anoLetivo}
                      </td>
                    </tr>
                  </React.Fragment>
                ))}
              </tbody>
            )}

            {/* CORPO DO EJA */}
            {anosEja.length > 0 && (
              <tbody>
                <tr>
                  <td
                    colSpan="18"
                    style={{
                      backgroundColor: "#e5e7eb",
                      fontWeight: "bold",
                      fontSize: "13px",
                      textAlign: "center",
                      padding: "4px",
                      border: "1px solid #000",
                    }}
                  >
                    EDUCAÇÃO DE JOVENS E ADULTOS - EJA
                  </td>
                </tr>
                {anosEja.map((ano) => (
                  <React.Fragment key={ano.id}>
                    <tr>
                      <td
                        rowSpan="2"
                        style={{
                          verticalAlign: "middle",
                          fontWeight: "bold",
                          fontSize: "9px",
                          textAlign: "center",
                        }}
                      >
                        <div style={{ lineHeight: "1.2" }}>
                          <span style={{ fontSize: "8px" }}>{ano.nivel}</span>
                          <br />
                          <span>{ano.serie}</span>
                        </div>
                      </td>
                      {chavesDisciplinas.map((disc) => (
                        <td key={disc} style={{ textAlign: "center" }}>
                          {ano.notas[disc]}
                        </td>
                      ))}
                      <td style={{ textAlign: "center" }}>{ano.diasLetivos}</td>
                      <td style={{ textAlign: "center" }}>
                        {ano.cargaHoraria}
                      </td>
                      <td style={{ fontWeight: "bold", textAlign: "center" }}>
                        {ano.situacao}
                      </td>
                    </tr>

                    <tr className="linha-estabelecimento">
                      <td
                        colSpan="17"
                        style={{
                          padding: "2px 8px",
                          fontSize: "9.5px",
                          lineHeight: "1.3",
                        }}
                      >
                        <strong>Estabelecimento:</strong> {ano.escola}
                        &nbsp;&nbsp;&nbsp;&nbsp;|&nbsp;&nbsp;&nbsp;&nbsp;
                        <strong>Local:</strong> {ano.local}
                        &nbsp;&nbsp;&nbsp;&nbsp;|&nbsp;&nbsp;&nbsp;&nbsp;
                        <strong>Ano:</strong> {ano.anoLetivo}
                      </td>
                    </tr>
                  </React.Fragment>
                ))}
              </tbody>
            )}

            {/* LEGENDA E ISENÇÃO */}
            <tbody>
              <tr>
                <td
                  colSpan="14"
                  rowSpan="3"
                  style={{
                    border: "1px solid #000",
                    padding: "6px",
                    verticalAlign: "top",
                    fontSize: "9px",
                    lineHeight: "1.4",
                  }}
                >
                  <div
                    style={{
                      fontWeight: "bold",
                      textAlign: "center",
                      marginBottom: "4px",
                      fontSize: "9.5px",
                    }}
                  >
                    LEGENDA - EDUCAÇÃO DE JOVENS E ADULTOS
                  </div>
                  <div>
                    NÍVEL I – ETAPA I - Alfabetização / ETAPA II - 1ª e 2ª série
                    / ETAPA III- 3ª e 4ª série.
                  </div>
                  <div>
                    NÍVEL II – ETAPA IV - 5ª e 6ª série / ETAPA V - 7ª e 8ª
                    série.
                  </div>
                  <div style={{ fontWeight: "bold", marginTop: "3px" }}>
                    LEGENDA: AP: APROVADO(A) RP: REPROVADO(A) TR: TRANSFERIDO(A)
                    DE: DESISTENTE
                  </div>
                </td>
                <td
                  colSpan="4"
                  rowSpan="3"
                  style={{
                    fontSize: "8.5px",
                    textAlign: "center",
                    verticalAlign: "middle",
                    border: "1px solid #000",
                    padding: "6px",
                    lineHeight: "1.2",
                  }}
                >
                  Documento Isento de Autenticação pelo Sistema Educacional com
                  base na Resolução nº 228/02 CEE, de 17/10/2002.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      )}

      <div
        className="data-local"
        style={{ marginTop: "15px", textAlign: "center", fontWeight: "bold" }}
      >
        COELHO NETO - MA, {new Date().toLocaleDateString("pt-BR")}
      </div>

      <div
        className="assinaturas-container"
        style={{
          marginTop: "25px",
          display: "flex",
          justifyContent: "space-around",
        }}
      >
        <div style={{ textAlign: "center", width: "40%" }}>
          <hr
            style={{
              border: "none",
              borderTop: "1px solid #000",
              margin: "0 0 5px 0",
            }}
          />
          <span>Maria do Socorro da Araújo Chaves</span>
          <br />
          <span>Gestor (a)- Portaria 084/2022 – CC</span>
        </div>
        <div style={{ textAlign: "center", width: "40%" }}>
          <hr
            style={{
              border: "none",
              borderTop: "1px solid #000",
              margin: "0 0 5px 0",
            }}
          />
          <span>Rosana Silva de Oliveira Alves</span>
          <br />
          <span>Secretario (a) - Portaria 090/2025 -CC</span>
        </div>
      </div>
    </div>
  );
};

export default Print;
