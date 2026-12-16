-- Shortcode {{< competencias tipo="direta" >}} ou {{< competencias tipo="compartilhada" >}}
-- Lê _dados/competencias-r5.tsv e monta a tabela de competências da Resolução CNRM nº 5/2023.
-- Coluna "capitulos": itens separados por ";", cada um "Título=caminho/arquivo.qmd" ou só "Título".
-- O capítulo vira link se o arquivo estiver no sumário do livro (_quarto.yml; no perfil
-- "rascunho", também _quarto-rascunho.yml). Caso contrário, aparece "em preparação".

local function ler(caminho)
  local f = io.open(caminho, "r")
  if not f then return nil end
  local s = f:read("a")
  f:close()
  return s
end

local function dividir(s, sep)
  local t = {}
  for parte in (s .. sep):gmatch("(.-)" .. sep) do table.insert(t, parte) end
  return t
end

local function aparar(s)
  return (s:gsub("^%s+", ""):gsub("%s+$", ""))
end

local function no_sumario(arquivo, sumarios)
  for _, yml in ipairs(sumarios) do
    if yml:find("- " .. arquivo, 1, true) or yml:find(": " .. arquivo, 1, true) then
      return true
    end
  end
  return false
end

local function celula_capitulos(campo, sumarios)
  local saida = {}
  for _, item in ipairs(dividir(campo, ";")) do
    item = aparar(item)
    if item ~= "" then
      local titulo, arquivo = item:match("^(.-)=(.+)$")
      titulo = aparar(titulo or item)
      if arquivo and no_sumario(aparar(arquivo), sumarios) then
        table.insert(saida, "[" .. titulo .. "](/" .. aparar(arquivo) .. ")")
      else
        table.insert(saida, titulo .. " *(em preparação)*")
      end
    end
  end
  return table.concat(saida, "; ")
end

return {
  ["competencias"] = function(args, kwargs, meta)
    local tipo = pandoc.utils.stringify(kwargs["tipo"] or "")
    local raiz = quarto.project.directory or "."
    local tsv = ler(raiz .. "/_dados/competencias-r5.tsv")
    if not tsv then
      return pandoc.Para(pandoc.Str("[tabela de competências não encontrada]"))
    end
    local sumarios = { ler(raiz .. "/_quarto.yml") or "" }
    local perfil = os.getenv("QUARTO_PROFILE") or ""
    if perfil:find("rascunho", 1, true) then
      table.insert(sumarios, ler(raiz .. "/_quarto-rascunho.yml") or "")
    end

    local linhas = {}
    if tipo == "direta" then
      table.insert(linhas, "| Ano | Item | Competência | Onde está no manual |")
      table.insert(linhas, "| --- | --- | --- | --- |")
    else
      table.insert(linhas, "| Ano | Item | Competência | Interface com a nutrologia | Capítulos |")
      table.insert(linhas, "| --- | --- | --- | --- | --- |")
    end

    local primeira = true
    for linha in tsv:gmatch("[^\r\n]+") do
      if primeira then
        primeira = false -- cabeçalho
      else
        local c = dividir(linha, "\t")
        -- colunas: tipo, ano, item, competencia, interface, capitulos
        if aparar(c[1] or "") == tipo then
          local caps = celula_capitulos(c[6] or "", sumarios)
          if tipo == "direta" then
            table.insert(linhas, "| " .. c[2] .. " | " .. c[3] .. " | " .. c[4] .. " | " .. caps .. " |")
          else
            table.insert(linhas, "| " .. c[2] .. " | " .. c[3] .. " | " .. c[4] .. " | " .. c[5] .. " | " .. caps .. " |")
          end
        end
      end
    end
    return pandoc.read(table.concat(linhas, "\n"), "markdown").blocks
  end
}
