import React, { Component } from 'react';

import {
  Container,
  Nav,
  Navbar,
  NavbarBrand,
  NavLink,
  NavItem,
  Button,

} from 'reactstrap';

import { BrowserRouter, Route, Routes } from 'react-router-dom';
import withRouter from '../helpers/withRouter';

import Login from '../pages/Login';
import Home from '../pages/Home';
import CadastrarUsuario from '../pages/Usuarios/CadastrarUsuario';
import ListarUsuario from '../pages/Usuarios/ListarUsuario';
import CadastrarTarefas from '../pages/Tarefas/CadastrarTarefas';
import ListarTarefas from '../pages/Tarefas/ListarTarefas';
import NotFound from '../pages/NotFound';
import PrivateRoute from '../components/PrivateRoute';


class MainLayout extends Component {

  render() {
    return (
      <div>
        <BrowserRouter>
        <Container>
          <Routes>
            <Route path="/" element={React.createElement(withRouter(Login))} />
            <Route path="/api/cadastrarUsuarios" element={<PrivateRoute>{React.createElement(withRouter(CadastrarUsuario))}</PrivateRoute>} />
            <Route path="/api/usuarios" element={<PrivateRoute><ListarUsuario /></PrivateRoute>} />
            <Route path="/api/usuarios/:userId" element={<PrivateRoute>{React.createElement(withRouter(ListarUsuario))}</PrivateRoute>} />
            <Route path="/api/cadastrarTarefas" element={<PrivateRoute>{React.createElement(withRouter(CadastrarTarefas))}</PrivateRoute>} />
            <Route path="/api/tarefas" element={<PrivateRoute><ListarTarefas /></PrivateRoute>} />
            <Route path="/api/tarefas/:taskId" element={<PrivateRoute>{React.createElement(withRouter(ListarTarefas))}</PrivateRoute>} />
            <Route path="/api/home" element={<PrivateRoute>{React.createElement(withRouter(Home))}</PrivateRoute>} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Container>
        </BrowserRouter>
      </div>
    );
  }
}

export default MainLayout;