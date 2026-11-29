import { useState } from "react";
import { Box, Tab, Tabs, Button } from "@mui/material";
import { a11yProps, TabPanel } from "../../../components/TabPanel/TabPanel";
import { useNavigate } from "react-router-dom";
import PermissionSearch from "./PermissionSearch";
import RoleSearch from "./RoleSearch";
function RolePermission() {
    const navigate = useNavigate()
    
    const [value, setValue] = useState<number>(0);
    const [createLink, setCreateLink] = useState<string>("/ConfigurationManagement/Permission/Create");
    const handleChange = (event: React.SyntheticEvent, newValue: number) => {
        setValue(newValue);
        switch(newValue){
            case 0:
                setCreateLink("/ConfigurationManagement/Permission/Create");
                break;
            case 1:
                setCreateLink("/ConfigurationManagement/Role/Create");
                break;
        }
    };
    return (
        <>
            <Box sx={{
                pt: 2,
                pl: 2,
                pr: 2,
                pb: 5,
                display: 'flex',
                flexDirection: 'column',
                gap: 2,
            }}>
                <Box
                    sx={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        borderBottom: 1,
                        borderColor: 'divider',
                        mb: 2
                    }}
                >
                    {/* Tabs on the left */}
                    <Tabs
                        value={value}
                        onChange={handleChange}
                        aria-label="basic tabs example"
                    >
                        <Tab label="Permissions" {...a11yProps(0)} />
                        <Tab label="Roles" {...a11yProps(1)} />
                    </Tabs>

                    {/* Create button on the right */}
                    <Button
                        variant="contained"
                        color="success"
                        onClick={() => {
                            navigate(createLink);
                        }}
                        sx={{ ml: 2, mb: 1 }}
                    >
                        Create
                    </Button>
                </Box>

                {/* Tab content */}
                <TabPanel value={value} index={0}>
                    {/* Tránh trường hợp gọi 3 api mặc dù chỉ sử dụng một */}
                    {value === 0 && <PermissionSearch />}
                </TabPanel>

                <TabPanel value={value} index={1}>
                    {value === 1 && <RoleSearch />}
                </TabPanel>

                {/* <TabPanel value={value} index={2}>
                    {value === 2 && <RolePermissionSearch />}
                </TabPanel> */}
            </Box>
        </>
    )
}

export default RolePermission;