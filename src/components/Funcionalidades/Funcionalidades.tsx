import { funcionalidades } from "../../data/funcionalidades";
import CardFuncionalidades from "./components/CardFuncionalidades";
import "./funcionalidades.css";

function Funcionalidades() {
    return (
        <section className="funcionalidade">
            <div className="container-funcionalide">
                <h2>Por que escolher a Edu track</h2>
                <p className="descrição-funcionalidades">Soluções completas desenhadas para o ecossistema de educação técnica profissonalizante</p>
            </div>

            <div className="grid-funcionalidades">
                {funcionalidades.map((item) => (
                    <CardFuncionalidades
                    key={item.id}
                    icon={item.icon}
                    titulo={item.title}
                    descricao={item.description}
                    />
                ))}
            </div>
        </section>
    )
}

export default Funcionalidades;