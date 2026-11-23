import Cone from "@/components/Cone";
import Cube from "@/components/Cube";
import Cylinder from "@/components/Cylinder";
import Diamond from "@/components/Diamond";
import Hyperboloid from "@/components/Hyperboloid";
import Pyramid from "@/components/Pyramid";
import Torus from "@/components/Torus";
import Sphere from "@/components/Sphere";

const shapes = [
    { name: "Sphere", component: <Sphere /> },
    { name: "Cylinder", component: <Cylinder /> },
    { name: "Torus", component: <Torus /> },
    { name: "Cone", component: <Cone /> },
    { name: "Cube", component: <Cube /> },
    { name: "Diamond", component: <Diamond /> },
    { name: "Pyramid", component: <Pyramid /> },
    { name: "Hyperboloid", component: <Hyperboloid /> },
];

function Shapes() {
    return (
        <div className="grid min-h-screen grid-cols-1 place-items-center bg-slate-950 md:grid-cols-2">
            {shapes.map(({ name, component }) => (
                <div
                    key={name}
                    className="h-screen w-full border border-white/50"
                >
                    {component}
                </div>
            ))}
        </div>
    );
}

export default Shapes;