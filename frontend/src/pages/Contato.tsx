import React from 'react';
import { MapPin, Phone, Mail, Clock, ArrowRight } from 'lucide-react';
import './Contato.css';

const Contato = () => {
  return (
    <div className="page-layout fade-in">
      <section className="container section">
        <div className="contato-grid">
          <div className="contato-info">
            <h1 className="contato-title">Visite Nosso Espaço</h1>
            <p className="contato-subtitle">
              Sinta-se à vontade para entrar em contato ou nos visitar. Estamos prontos para receber você.
            </p>

            <div className="info-blocks">
              <div className="info-block">
                <MapPin className="info-icon" />
                <div>
                  <h3>Endereço</h3>
                  <p>Rua da Elegância, 123<br/>Jardins, São Paulo - SP<br/>CEP 01400-000</p>
                </div>
              </div>
              
              <div className="info-block">
                <Phone className="info-icon" />
                <div>
                  <h3>Telefone / WhatsApp</h3>
                  <p>(11) 99999-9999<br/>(11) 3000-0000</p>
                </div>
              </div>

              <div className="info-block">
                <Mail className="info-icon" />
                <div>
                  <h3>E-mail</h3>
                  <p>contato@julianamoura.com.br</p>
                </div>
              </div>

              <div className="info-block">
                <Clock className="info-icon" />
                <div>
                  <h3>Horário de Funcionamento</h3>
                  <p>Terça a Sábado: 09h às 20h<br/>Domingo e Segunda: Fechado</p>
                </div>
              </div>
            </div>

            <div className="contato-cta">
              <a href="https://wa.me/5511999999999" target="_blank" rel="noreferrer" className="btn btn-primary">
                Agendar via WhatsApp <ArrowRight size={18} style={{marginLeft: '0.5rem'}}/>
              </a>
            </div>
          </div>

          <div className="contato-form-container">
            <h2>Envie uma Mensagem</h2>
            <form className="contato-form" onSubmit={(e) => e.preventDefault()}>
              <div className="form-group">
                <label htmlFor="name">Nome Completo</label>
                <input type="text" id="name" placeholder="Como gosta de ser chamada?" required />
              </div>
              
              <div className="form-group">
                <label htmlFor="email">E-mail</label>
                <input type="email" id="email" placeholder="seu@email.com" required />
              </div>

              <div className="form-group">
                <label htmlFor="service">Serviço de Interesse</label>
                <select id="service">
                  <option value="">Selecione um serviço</option>
                  <option value="cabelo">Cabelo (Corte, Cor, Tratamento)</option>
                  <option value="unhas">Unhas (Manicure, Pedicure, Gel)</option>
                  <option value="outros">Outros / Consultoria</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="message">Mensagem</label>
                <textarea id="message" rows={5} placeholder="Como podemos ajudar você hoje?" required></textarea>
              </div>

              <button type="submit" className="btn btn-outline" style={{width: '100%'}}>
                Enviar Mensagem
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contato;
