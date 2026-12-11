import { useAuthContext } from "../contexts/AuthContext"
import { UserService } from "../services/users.service";

export const useRole = () => {
    const { user } = useAuthContext();

    const userRole = UserService.findUserRole(user);

    const hasRole = (role: string) => {
        return userRole === role;
    }

    return {
        userRole,
        hasRole,
        isAdmin: hasRole('Admin'),
        isPepinieriste: hasRole('Pépiniériste'),
        isReboiseur: hasRole('Reboiseur'),
        isPatrouilleur: hasRole('Patrouilleur')
    };
}