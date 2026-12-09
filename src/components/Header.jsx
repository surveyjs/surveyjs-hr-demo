import GroupsIcon from "@mui/icons-material/Groups";
import LogoutIcon from "@mui/icons-material/Logout";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { Link as RouterLink, useLocation } from "react-router-dom";
import { useApp } from "../app/AppContext.jsx";

const HR_NAV = [
  { id: "manage", label: "Manage Employees", to: "/manage", match: (path) => path === "/manage" || path.startsWith("/employees/") },
  { id: "register", label: "Register Employee", to: "/register" },
  { id: "payroll", label: "Payroll", to: "/payroll", match: (path) => path === "/payroll" || path.startsWith("/payroll/") },
  { id: "benefits", label: "Benefits", to: "/benefits", match: (path) => path === "/benefits" || path.startsWith("/benefits/") },
  { id: "settings", label: "Settings", to: "/settings" }
];

const EMPLOYEE_NAV = [
  { id: "profile", label: "My Profile", to: "/profile" },
  { id: "payroll", label: "Payroll", to: "/payroll", match: (path) => path === "/payroll" || path.startsWith("/payroll/") },
  { id: "benefits", label: "Benefits", to: "/benefits", match: (path) => path === "/benefits" || path.startsWith("/benefits/") }
];

export default function Header() {
  const { openIndex, currentUser, logout } = useApp();
  const { pathname } = useLocation();
  const nav = currentUser?.role === "employee" ? EMPLOYEE_NAV : HR_NAV;

  return (
    <Box
      component="header"
      sx={{
        borderBottom: 1,
        borderColor: "divider",
        bgcolor: "background.paper"
      }}
    >
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          maxWidth: "lg",
          mx: "auto",
          width: "100%",
          columnGap: { xs: 2, lg: 3, xl: 4 },
          rowGap: 0.75,
          px: { xs: 2, sm: 3 },
          pt: { xs: 1.25, lg: 0 },
          minHeight: { lg: 64 },
          flexWrap: { xs: "wrap", lg: "nowrap" }
        }}
      >
        <Stack
          component="button"
          type="button"
          direction="row"
          spacing={1}
          alignItems="center"
          onClick={openIndex}
          aria-label="Acme HR"
          sx={{
            flexShrink: 0,
            m: 0,
            p: 0,
            border: 0,
            bgcolor: "transparent",
            color: "primary.main",
            font: "inherit",
            cursor: "pointer"
          }}
        >
          <GroupsIcon sx={{ fontSize: { xs: 24, sm: 28 } }} />
          <Typography
            component="span"
            noWrap
            sx={{
              fontWeight: 700,
              letterSpacing: { xs: "0.12em", xl: "0.14em" },
              fontSize: { xs: 12, sm: 13, xl: 14 },
              textTransform: "uppercase"
            }}
          >
            Acme HR
          </Typography>
        </Stack>
        {currentUser ? (
          <Stack
            direction="row"
            component="nav"
            aria-label="Primary"
            sx={{
              order: { xs: 3, lg: 0 },
              flexBasis: { xs: "100%", lg: "auto" },
              flexGrow: { lg: 1 },
              alignSelf: "stretch",
              alignItems: "stretch",
              justifyContent: { xs: "space-between", sm: "flex-start" },
              gap: { xs: 1.75, sm: 4, lg: 2.5, xl: 3.25 },
              minWidth: 0,
              minHeight: { xs: 38, sm: 40 }
            }}
          >
            {nav.map((item) => {
              const selected = item.match ? item.match(pathname) : pathname === item.to;
              return (
                <Button
                  key={item.id}
                  component={RouterLink}
                  to={item.to}
                  variant="text"
                  aria-current={selected ? "page" : undefined}
                  sx={{
                    position: "relative",
                    alignSelf: "stretch",
                    flexShrink: 0,
                    minWidth: 0,
                    minHeight: 0,
                    px: 0,
                    borderRadius: 0,
                    fontSize: { xs: 10, sm: 12, xl: 13 },
                    fontWeight: 600,
                    whiteSpace: "nowrap",
                    color: selected ? "primary.main" : "text.secondary",
                    bgcolor: "transparent",
                    "&:hover": { bgcolor: "transparent", color: "primary.main" },
                    "&::after": {
                      content: '""',
                      display: selected ? "block" : "none",
                      position: "absolute",
                      left: 0,
                      right: 0,
                      bottom: "-1px",
                      height: 3,
                      borderRadius: "3px 3px 0 0",
                      bgcolor: "primary.main"
                    }
                  }}
                >
                  {item.label}
                </Button>
              );
            })}
          </Stack>
        ) : null}
        {currentUser ? (
          <Stack
            direction="row"
            spacing={{ xs: 1, sm: 1.5, xl: 2 }}
            alignItems="center"
            sx={{ ml: "auto", minWidth: 0, whiteSpace: "nowrap" }}
          >
            <Typography noWrap sx={{ fontWeight: 600, fontSize: { xs: 11, sm: 12 } }}>
              {currentUser.fullName}
            </Typography>
            <Button
              type="button"
              aria-label="Log Out"
              onClick={logout}
              startIcon={<LogoutIcon sx={{ fontSize: 18 }} />}
              sx={{
                flexShrink: 0,
                minWidth: 0,
                px: { xs: 1, sm: 1.5, xl: 2 },
                borderRadius: 0,
                borderLeft: 1,
                borderColor: "divider",
                color: "text.secondary",
                fontSize: { xs: 11, sm: 12 },
                fontWeight: 600,
                "&:hover": { bgcolor: "transparent", color: "primary.main" },
                "& .MuiButton-startIcon": { mr: { xs: 0, xl: 1 } }
              }}
            >
              <Box component="span" sx={{ display: { xs: "none", xl: "inline" } }}>Log Out</Box>
            </Button>
          </Stack>
        ) : (
          <Typography
            variant="body2"
            sx={{
              ml: "auto",
              flexShrink: 0,
              px: 1.5,
              py: 0.5,
              border: 1,
              borderColor: "divider",
              borderRadius: 999,
              color: "text.secondary",
              fontSize: 12,
              fontWeight: 600,
              whiteSpace: "nowrap"
            }}
          >
            Local demo
          </Typography>
        )}
      </Box>
    </Box>
  );
}
