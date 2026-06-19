const express = require("express");
const router = express.Router();
const { body, validationResult } = require("express-validator");
var { validarCPF } = require("../helpers/validacoes");

router.get("/", function (req, res) {
  res.render("pages/index", {resultado: null,listaErros: null,campos: { nome: "", cpf: "", valorCompra: "" }
  });
});


router.post(
  "/index",

  body("nome")
    .isLength({ min: 3 }).withMessage("Nome deve ter no mínimo 3 caracteres"),

  body("cpf")
    .isLength({ min: 11, max: 11 }).withMessage("CPF deve ter 11 caracteres")
    .custom((value) => {
      if (!validarCPF(value)) {
        throw new Error("CPF inválido");
      }
      return true;
    }),

  body("valorCompra")
    .notEmpty().withMessage("Informe o valor da compra")
    .isFloat({ gt: 0 }).withMessage("Valor deve ser numérico"),

  function (req, res) {
    const erros = validationResult(req);

    if (!erros.isEmpty()) {
      return res.render("pages/index", {
        resultado: null,
        listaErros: erros,
        campos: req.body
      });
    }

    let valorCompra = Number(req.body.valorCompra);
    let desconto = 0;

    if (valorCompra < 100) {
      desconto = valorCompra * 0.02;
    } else if (valorCompra < 500) {
      desconto = valorCompra * 0.07;
    } else if (valorCompra < 1500) {
      desconto = valorCompra * 0.12;
    } else {
      desconto = valorCompra * 0.18;
    }

    let resultado = { nome: req.body.nome,cpf: req.body.cpf,valorCompra, valorDesconto: desconto,valorFinal: valorCompra - desconto,percentualDesconto: 
      (desconto / valorCompra) * 100
    };

    return res.render("pages/index", {resultado,listaErros: null,campos: req.body});
  }
);

module.exports = router;