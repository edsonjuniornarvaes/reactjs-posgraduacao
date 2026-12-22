import React from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';

// Ponte para os class components originais, que usam this.props.history/match
// (API do React Router v5) sobre o React Router atual.
export default function withRouter(Component) {
  function Wrapped(props) {
    const navigate = useNavigate();
    const location = useLocation();
    const params = useParams();
    return (
      <Component
        {...props}
        history={{ push: (to) => navigate(to) }}
        location={location}
        match={{ params }}
      />
    );
  }
  return Wrapped;
}
