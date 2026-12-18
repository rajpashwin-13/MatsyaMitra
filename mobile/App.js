import { Picker } from "@react-native-picker/picker";

import React, { useState, useEffect } from "react";
import * as SecureStore from "expo-secure-store";
import {
  SafeAreaView,
  ScrollView,
  View,
  Text,
  Alert,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import Svg, {
  Path,
  Circle,
  Rect,
  Line,
  Polyline,
} from "react-native-svg";

// --------------------------------------------------
// CONFIGURATION
// --------------------------------------------------
const API_BASE = "http://192.168.29.239:5000";
const API_URL = `${API_BASE}/api/vendors`;

const C = {
  bg: "#F5F6EF",
  white: "#FFFFFF",
  green: "#176B57",
  greenDark: "#124B3E",
  greenLight: "#E2F0E8",
  greenPale: "#F0F6F0",
  text: "#193D33",
  muted: "#7C8D83",
  border: "#E5EAE2",
  gold: "#D7A45B",
  red: "#C76E5E",
};

// --------------------------------------------------
// TRANSLATIONS
// --------------------------------------------------

const translations = {
  Kannada: {
    tagline: "ನಿಮ್ಮ ಮೀನು ವ್ಯಾಪಾರ, ಈಗ ಇನ್ನಷ್ಟು ಸುಲಭ.",
    intro: "ಕರಾವಳಿ ಕರ್ನಾಟಕದ ಸಣ್ಣ ಮೀನು ಮಾರಾಟಗಾರರಿಗಾಗಿ ಸರಳ ಡಿಜಿಟಲ್ ಸಹಾಯಕ.",
    name: "ನಿಮ್ಮ ಹೆಸರು",
    phone: "ಮೊಬೈಲ್ ಸಂಖ್ಯೆ",
    location: "ನೀವು ಎಲ್ಲಿ ಮೀನು ಮಾರಾಟ ಮಾಡುತ್ತೀರಿ?",
    language: "ನಿಮ್ಮ ಭಾಷೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ",
    button: "ನನ್ನ ವ್ಯಾಪಾರವನ್ನು ನೋಂದಾಯಿಸಿ",
    features: [
      ["inventory", "ಮೀನಿನ ದಾಸ್ತಾನು", "ನಿಮ್ಮ ಬಳಿ ಇರುವ ಮೀನಿನ ಪ್ರಮಾಣ ತಿಳಿಯಿರಿ."],
      ["sales", "ಖರೀದಿ ಮತ್ತು ಮಾರಾಟ", "ದಿನನಿತ್ಯದ ವ್ಯಾಪಾರದ ವಿವರಗಳನ್ನು ದಾಖಲಿಸಿ."],
      ["chart", "ಆದಾಯದ ಮಾಹಿತಿ", "ಮಾರಾಟ, ಖರ್ಚು ಮತ್ತು ಲಾಭವನ್ನು ತಿಳಿಯಿರಿ."],
    ],
  },
  English: {
    tagline: "Your fish business, made easier.",
    intro: "A simple digital companion for small-scale fish sellers across coastal Karnataka.",
    name: "Your name",
    phone: "Mobile number",
    location: "Where do you sell fish?",
    language: "Choose your language",
    button: "Register my business",
    features: [
      ["inventory", "Keep track of your fish", "Know how much fish you have available."],
      ["sales", "Record buying and selling", "Keep your daily business records organised."],
      ["chart", "Understand your earnings", "See your sales, expenses and profit."],
    ],
  },
  Tulu: {
    tagline: "Your fish business, made easier.",
    intro: "A simple digital companion for small-scale fish sellers across coastal Karnataka.",
    name: "Your name",
    phone: "Mobile number",
    location: "Where do you sell fish?",
    language: "Choose your language",
    button: "Register my business",
    features: [
      ["inventory", "Track your fish", "Know how much fish you have available."],
      ["sales", "Record buying and selling", "Organise your daily business records."],
      ["chart", "Understand your earnings", "See your sales, expenses and profit."],
    ],
  },
};

// --------------------------------------------------
// REUSABLE SVG ICONS
// --------------------------------------------------

function Icon({ name, size = 22, color = C.green, strokeWidth = 1.8 }) {
  const common = {
    stroke: color,
    strokeWidth,
    fill: "none",
    strokeLinecap: "round",
    strokeLinejoin: "round",
  };

  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      {name === "wallet" && (
        <>
          <Rect x="3" y="5" width="18" height="15" rx="2.5" {...common} />
          <Path d="M3 9h18M16 14h2" {...common} />
          <Path d="M7 5V3h10v2" {...common} />
        </>
      )}
      {name === "fish" && (
        <>
          <Path d="M3 12c4-6 11-7 16-2l3-3v10l-3-3c-5 5-12 4-16-2Z" {...common} />
          <Circle cx="8" cy="11" r="1" fill={color} />
          <Path d="M13 9c1 2 1 4 0 6" {...common} />
        </>
      )}
      {name === "receipt" && (
        <>
          <Path d="M6 3h12v18l-3-2-3 2-3-2-3 2V3Z" {...common} />
          <Path d="M9 8h6M9 12h6M9 16h3" {...common} />
        </>
      )}
      {name === "chart" && (
        <>
          <Path d="M4 19V5M4 19h17" {...common} />
          <Polyline points="7,15 11,11 14,13 19,7" {...common} />
          <Path d="M15 7h4v4" {...common} />
        </>
      )}
      {name === "box" && (
        <>
          <Path d="m12 3 9 5-9 5-9-5 9-5Z" {...common} />
          <Path d="M3 8v9l9 5 9-5V8M12 13v9" {...common} />
        </>
      )}
      {name === "home" && (
        <Path d="m3 11 9-8 9 8v9h-6v-6H9v6H3v-9Z" {...common} />
      )}
      {name === "history" && (
        <>
          <Path d="M3 12a9 9 0 1 0 3-6.7L3 8" {...common} />
          <Path d="M3 3v5h5M12 7v5l3 2" {...common} />
        </>
      )}
      {name === "user" && (
        <>
          <Circle cx="12" cy="8" r="4" {...common} />
          <Path d="M4 21c0-4 3-7 8-7s8 3 8 7" {...common} />
        </>
      )}
      {name === "location" && (
        <>
          <Path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" {...common} />
          <Circle cx="12" cy="10" r="2.5" {...common} />
        </>
      )}
      {name === "phone" && (
        <Path d="M6 3h4l2 5-3 2c1 3 3 5 6 6l2-3 5 2v4c0 1-1 2-2 2C10 20 4 14 3 5c0-1 1-2 3-2Z" {...common} />
      )}
      {name === "arrow" && (
        <Path d="M5 12h14m-6-6 6 6-6 6" {...common} />
      )}
      {name === "plus" && (
        <Path d="M12 5v14M5 12h14" {...common} />
      )}
      {name === "calendar" && (
        <>
          <Rect x="3" y="5" width="18" height="16" rx="2" {...common} />
          <Path d="M7 3v4m10-4v4M3 10h18" {...common} />
        </>
      )}
      {name === "settings" && (
        <>
          <Circle cx="12" cy="12" r="3" {...common} />
          <Path d="M19 13.5a7 7 0 0 0 0-3l2-1.5-2-3.5-2.4 1a8 8 0 0 0-2.6-1.5L13.5 3h-4L9 5a8 8 0 0 0-2.6 1.5l-2.4-1-2 3.5L4 10.5a7 7 0 0 0 0 3l-2 1.5 2 3.5 2.4-1A8 8 0 0 0 9 19l.5 2h4l.5-2a8 8 0 0 0 2.6-1.5l2.4 1 2-3.5-2-1.5Z" {...common} />
        </>
      )}
    </Svg>
  );
}

// --------------------------------------------------
// REGISTRATION BRAND ELEMENTS
// --------------------------------------------------

function BrandMark() {
  return (
    <View style={styles.brandMark}>
      <Svg width="34" height="34" viewBox="0 0 40 40">
        <Path d="M5 12 Q14 4 23 12 Q29 18 35 12" stroke={C.green} strokeWidth="3" fill="none" strokeLinecap="round" />
        <Path d="M5 21 Q14 13 23 21 Q29 27 35 21" stroke={C.green} strokeWidth="3" fill="none" strokeLinecap="round" />
        <Path d="M5 30 Q14 22 23 30" stroke={C.green} strokeWidth="3" fill="none" strokeLinecap="round" />
      </Svg>
    </View>
  );
}

function FishIllustration() {
  return (
    <View style={styles.illustration}>
      <View style={styles.sun} />
      <View style={styles.birdOne}>
        <Svg width="45" height="25" viewBox="0 0 45 25">
          <Path d="M2 17 Q12 2 22 15 Q32 2 43 17" stroke="#619B87" strokeWidth="2" fill="none" />
        </Svg>
      </View>

      <Svg width="240" height="125" viewBox="0 0 240 125">
        <Path d="M30 43 Q60 12 91 40 Q60 67 30 43Z" fill="#75B7A3" stroke="#236D60" strokeWidth="2" />
        <Path d="M30 43 L14 29 L14 57Z" fill="#75B7A3" stroke="#236D60" strokeWidth="2" />
        <Circle cx="43" cy="41" r="2.5" fill="#193F36" />
        <Path d="M116 38 Q148 8 179 39 Q148 69 116 38Z" fill="#D9A96B" stroke="#95683D" strokeWidth="2" />
        <Path d="M116 38 L100 25 L100 51Z" fill="#D9A96B" stroke="#95683D" strokeWidth="2" />
        <Circle cx="129" cy="36" r="2.5" fill="#193F36" />
        <Path d="M32 76 Q120 53 208 76 L190 111 Q120 123 50 111Z" fill="#B98251" stroke="#855B39" strokeWidth="3" />
        <Path d="M32 76 Q120 98 208 76" stroke="#855B39" strokeWidth="4" fill="none" />
        <Path d="M53 88 Q120 105 187 88" stroke="#E4B987" strokeWidth="3" fill="none" />
      </Svg>

      <View style={styles.illustrationGround} />
      <Text style={styles.illustrationTitle}>ನಮ್ಮ ಮೀನುಗಾರರು, ನಮ್ಮ ಹೆಮ್ಮೆ</Text>
      <Text style={styles.illustrationSubtitle}>Supporting coastal livelihoods</Text>
    </View>
  );
}

function FeatureIcon({ type }) {
  return (
    <View style={styles.featureIcon}>
      <Icon name={type === "inventory" ? "box" : type === "sales" ? "wallet" : "chart"} />
    </View>
  );
}

// --------------------------------------------------
// DASHBOARD COMPONENTS
// --------------------------------------------------

function StatCard({ title, value, subtitle, icon, accent, dark }) {
  return (
    <View style={[styles.statCard, dark && styles.statCardDark]}>
      <View style={styles.statTop}>
        <View style={[styles.statIcon, { backgroundColor: dark ? "#326E5D" : C.greenLight }]}>
          <Icon name={icon} color={dark ? "#FFFFFF" : accent || C.green} size={21} />
        </View>
        <Text style={[styles.statSubtitle, dark && { color: "#C6DED2" }]}>{subtitle}</Text>
      </View>
      <Text style={[styles.statTitle, dark && { color: "#D9E9E0" }]}>{title}</Text>
      <Text style={[styles.statValue, dark && { color: "#FFFFFF" }]}>{value}</Text>
    </View>
  );
}

function SalesChart() {
  const values = [35, 48, 42, 67, 55, 76, 62];
  const labels = ["M", "T", "W", "T", "F", "S", "S"];
  const points = values.map((v, i) => `${25 + i * 43},${112 - v}`).join(" ");

  return (
    <View style={styles.chartCard}>
      <View style={styles.sectionHeader}>
        <View>
          <Text style={styles.sectionTitle}>Sales activity</Text>
          <Text style={styles.sectionSubtitle}>Weekly sample visualization</Text>
        </View>
        <View style={styles.chartTag}>
          <Text style={styles.chartTagText}>DEMO</Text>
        </View>
      </View>

      <View style={styles.chartArea}>
        <Svg width="100%" height="145" viewBox="0 0 310 125">
          {[25, 55, 85, 115].map((y) => (
            <Line key={y} x1="12" y1={y} x2="300" y2={y} stroke="#E9EEE8" strokeWidth="1" strokeDasharray="4 5" />
          ))}
          <Polyline points={points} fill="none" stroke={C.green} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          {values.map((v, i) => (
            <Circle key={i} cx={25 + i * 43} cy={112 - v} r="4" fill={C.white} stroke={C.green} strokeWidth="2.5" />
          ))}
        </Svg>
        <View style={styles.chartLabels}>
          {labels.map((day, i) => (
            <Text key={i} style={styles.chartLabel}>{day}</Text>
          ))}
        </View>
      </View>
      <Text style={styles.demoNotice}>Illustrative chart only. Real sales data will appear when transactions are connected.</Text>
    </View>
  );
}

function SectionHeader({ title, subtitle, action }) {
  return (
    <View style={styles.sectionHeader}>
      <View>
        <Text style={styles.sectionTitle}>{title}</Text>
        {subtitle ? <Text style={styles.sectionSubtitle}>{subtitle}</Text> : null}
      </View>
      {action ? <Text style={styles.sectionAction}>{action}</Text> : null}
    </View>
  );
}

// --------------------------------------------------
// DASHBOARD SCREENS
// --------------------------------------------------

function HomeScreen({ vendor }) {
  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.dashboardContent}
    >
      <View style={styles.dashboardHeader}>
        <View style={styles.headerTopRow}>
          <View style={styles.brand}>
            <BrandMark />
            <Text style={styles.brandText}>
              Matsya<Text style={styles.brandHighlight}>Mitra</Text>
            </Text>
          </View>
          <View style={styles.dateBadge}>
            <Icon name="calendar" size={15} color={C.green} />
            <Text style={styles.dateText}>TODAY</Text>
          </View>
        </View>

        <Text style={styles.greetingSmall}>YOUR BUSINESS, AT A GLANCE</Text>
        <Text style={styles.greeting}>Namaskara, {vendor.vendor_name}!</Text>
        <Text style={styles.greetingSub}>Let's see how your business is doing today.</Text>
      </View>

      <View style={styles.overviewHeading}>
        <Text style={styles.sectionTitle}>Today's overview</Text>
        <Text style={styles.sectionSubtitle}>Your financial snapshot</Text>
      </View>

      <View style={styles.statsGrid}>
        <StatCard
          title="Today's Sales"
          value="₹ 0"
          subtitle="Recorded today"
          icon="wallet"
        />
        <StatCard
          title="Purchases"
          value="₹ 0"
          subtitle="Fish bought"
          icon="fish"
        />
        <StatCard
          title="Expenses"
          value="₹ 0"
          subtitle="Other costs"
          icon="receipt"
        />
        <StatCard
          title="Estimated Profit"
          value="₹ 0"
          subtitle="Sales − costs"
          icon="chart"
          dark
        />
      </View>

      <SalesChart />

      <View style={styles.inventoryCard}>
        <View style={styles.inventoryTop}>
          <View style={styles.inventoryIcon}>
            <Icon name="box" size={23} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.inventoryTitle}>Your fish inventory</Text>
            <Text style={styles.inventorySubtitle}>Keep track of available stock</Text>
          </View>
          <Icon name="arrow" size={20} />
        </View>
        <View style={styles.inventoryDivider} />
        <Text style={styles.emptyTitle}>No stock recorded yet</Text>
        <Text style={styles.emptyText}>Once you record your fish purchases, your available inventory can be shown here.</Text>
      </View>

      <View style={styles.quickInfoCard}>
        <Text style={styles.quickInfoLabel}>YOUR BUSINESS ACCOUNT</Text>
        <Text style={styles.quickInfoName}>{vendor.vendor_name}</Text>
        <View style={styles.quickInfoRow}>
          <Icon name="location" size={16} color={C.muted} />
          <Text style={styles.quickInfoText}>{vendor.location || "Location not provided"}</Text>
        </View>
        <View style={styles.quickInfoRow}>
          <Icon name="phone" size={16} color={C.muted} />
          <Text style={styles.quickInfoText}>{vendor.phone}</Text>
        </View>
      </View>

      <Text style={styles.dashboardFooter}>MADE FOR COASTAL KARNATAKA</Text>
    </ScrollView>
  );
}


function InventoryScreen({ vendorId }) {
  const [inventory, setInventory] = React.useState([]);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState("");



const loadInventory = async () => {
  try {
    setLoading(true);
    setError("");
const token = await SecureStore.getItemAsync("matsyamitra_token");

    if (!token) {
      throw new Error("Session expired. Please log in again.");
    }

    const response = await fetch(
      `${API_BASE}/api/inventory/${vendorId}`,
      {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      }
    );

    const data = await response.json();

    if (!response.ok || !data.success) {
      throw new Error(data.message || "Unable to load inventory.");
    }

    setInventory(data.inventory || []);

  } catch (err) {
    setError(err.message || "Could not connect to server.");
  } finally {
    setLoading(false);
  }
};


  React.useEffect(() => {
    loadInventory();
  }, [vendorId]);

  const totalStock = inventory.reduce(
    (sum, item) => sum + Number(item.available_stock || 0),
    0
  );

  return (
    <ScrollView
      contentContainerStyle={styles.pageContent}
      showsVerticalScrollIndicator={false}
    >
      <Text style={styles.pageEyebrow}>YOUR STOCK</Text>
      <Text style={styles.pageTitle}>Fish inventory</Text>
      <Text style={styles.pageDescription}>
        Track the fish available in your business.
      </Text>

      <View style={{
        backgroundColor: C.greenDark,
        borderRadius: 19,
        padding: 20,
        marginBottom: 22
      }}>
        <Text style={{ color: "#C6DED2", fontSize: 12 }}>
          Total available stock
        </Text>
        <Text style={{
          color: "#FFFFFF",
          fontSize: 30,
          fontWeight: "800",
          marginTop: 6
        }}>
          {totalStock.toFixed(2)} kg
        </Text>
        <Text style={{ color: "#C6DED2", fontSize: 11, marginTop: 5 }}>
          Across {inventory.length} fish varieties
        </Text>
      </View>

      <View style={{
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 15
      }}>
        <Text style={styles.sectionTitle}>Available fish</Text>

        <TouchableOpacity onPress={loadInventory}>
          <Text style={{ color: C.green, fontWeight: "700" }}>
            ↻ Refresh
          </Text>
        </TouchableOpacity>
      </View>

      {loading ? (
        <Text style={{ color: C.muted, textAlign: "center", marginTop: 30 }}>
          Loading your inventory...
        </Text>
      ) : error ? (
        <View style={styles.emptyPageCard}>
          <Text style={styles.emptyPageTitle}>Unable to load stock</Text>
          <Text style={styles.emptyPageText}>{error}</Text>
          <TouchableOpacity onPress={loadInventory}>
            <Text style={{ color: C.green, fontWeight: "700", marginTop: 15 }}>
              Try again
            </Text>
          </TouchableOpacity>
        </View>
      ) : inventory.length === 0 ? (
        <View style={styles.emptyPageCard}>
          <View style={styles.emptyIllustration}>
            <Icon name="fish" size={42} />
          </View>
          <Text style={styles.emptyPageTitle}>Your inventory is empty</Text>
          <Text style={styles.emptyPageText}>
            Record a fish purchase to see your stock here.
          </Text>
        </View>
      ) : (
        inventory.map((item) => (
          <View
            key={item.fish_id}
            style={{
              backgroundColor: C.white,
              borderRadius: 17,
              padding: 17,
              marginBottom: 12,
              borderWidth: 1,
              borderColor: C.border
            }}
          >
            <View style={{
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "center"
            }}>
              <View style={{ flex: 1 }}>
                <Text style={{
                  color: C.text,
                  fontSize: 16,
                  fontWeight: "800"
                }}>
                  {item.english_name}
                </Text>

                {!!item.kannada_name && (
                  <Text style={{
                    color: C.muted,
                    fontSize: 12,
                    marginTop: 4
                  }}>
                    {item.kannada_name}
                  </Text>
                )}

                {!!item.tulu_name && (
                  <Text style={{
                    color: C.muted,
                    fontSize: 11,
                    marginTop: 3
                  }}>
                    Tulu: {item.tulu_name}
                  </Text>
                )}
              </View>

              <View style={{
                backgroundColor: C.greenLight,
                padding: 12,
                borderRadius: 13,
                alignItems: "center"
              }}>
                <Text style={{
                  color: C.green,
                  fontSize: 19,
                  fontWeight: "800"
                }}>
                  {Number(item.available_stock).toFixed(2)}
                </Text>
                <Text style={{ color: C.green, fontSize: 10 }}>
                  {item.unit}
                </Text>
              </View>
            </View>

            <View style={{
              height: 1,
              backgroundColor: C.border,
              marginVertical: 13
            }} />

            <View style={{
              flexDirection: "row",
              justifyContent: "space-between"
            }}>
              <Text style={{ color: C.muted, fontSize: 11 }}>
                Purchased: {Number(item.total_purchased).toFixed(2)} kg
              </Text>
              <Text style={{ color: C.muted, fontSize: 11 }}>
                Sold: {Number(item.total_sold).toFixed(2)} kg
              </Text>
            </View>
          </View>
        ))
      )}
    </ScrollView>
  );
}



function TransactionsScreen() {
  return (
    <ScrollView contentContainerStyle={styles.pageContent}>
      <Text style={styles.pageEyebrow}>BUSINESS RECORDS</Text>
      <Text style={styles.pageTitle}>Transactions</Text>
      <Text style={styles.pageDescription}>View your daily purchases, sales and expenses.</Text>




      <View style={styles.transactionSummary}>
        <View>
          <Text style={styles.transactionSummaryLabel}>Total recorded</Text>
          <Text style={styles.transactionSummaryValue}>₹ 0</Text>
        </View>
        <Icon name="receipt" size={29} color="#FFFFFF" />
      </View>

      <View style={styles.emptyPageCard}>
        <View style={styles.emptyIllustration}>
          <Icon name="history" size={40} />
        </View>
        <Text style={styles.emptyPageTitle}>No transactions yet</Text>
        <Text style={styles.emptyPageText}>Your sales, purchases and expenses will appear here when recorded.</Text>
        <View style={styles.comingSoonBadge}>
          <Text style={styles.comingSoonText}>TRANSACTION ENTRY COMING NEXT</Text>
        </View>
      </View>
    </ScrollView>
  );
}

function ProfileScreen({ vendor, onLogout, loading }) {
  return (
    <ScrollView contentContainerStyle={styles.pageContent}>
      <Text style={styles.pageEyebrow}>YOUR ACCOUNT</Text>
      <Text style={styles.pageTitle}>Vendor profile</Text>
      <Text style={styles.pageDescription}>
        Your MatsyaMitra registration information.
      </Text>

      <View style={styles.profileCard}>
        <View style={styles.profileAvatar}>
          <Icon name="user" size={32} color={C.green} />
        </View>

        <Text style={styles.profileName}>{vendor.vendor_name}</Text>
        <Text style={styles.profileRole}>Registered fish vendor</Text>
        <View style={styles.profileDivider} />

        <ProfileRow icon="phone" label="Mobile number" value={vendor.phone} />
        <ProfileRow icon="location" label="Business location" value={vendor.location || "Not provided"} />
        <ProfileRow icon="settings" label="Preferred language" value={vendor.preferred_language} />
        <ProfileRow icon="receipt" label="Vendor ID" value={`#${vendor.vendor_id}`} />
      </View>

      <Text style={styles.profileNote}>
        MatsyaMitra · Supporting coastal livelihoods
      </Text>

      <TouchableOpacity
        onPress={onLogout}
        disabled={loading}
        style={{
          backgroundColor: "#FCEAE7",
          padding: 16,
          borderRadius: 13,
          alignItems: "center",
          marginTop: 24,
          opacity: loading ? 0.6 : 1,
        }}
      >
        <Text style={{ color: "#B54738", fontWeight: "800", fontSize: 15 }}>
          {loading ? "Logging out..." : "Log out"}
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

function ProfileRow({ icon, label, value }) {
  return (
    <View style={styles.profileRow}>
      <View style={styles.profileRowIcon}>
        <Icon name={icon} size={18} />
      </View>
      <View style={{ flex: 1 }}>
        <Text style={styles.profileRowLabel}>{label}</Text>
        <Text style={styles.profileRowValue}>{value}</Text>
      </View>
    </View>
  );
}

// --------------------------------------------------
// BOTTOM NAVIGATION
// --------------------------------------------------

function BottomNavigation({ active, onChange }) {
  const tabs = [
  { id: "home", label: "Home", icon: "home" },
  { id: "purchase", label: "Purchase", icon: "plus" },
  { id: "inventory", label: "Inventory", icon: "box" },
  { id: "transactions", label: "Records", icon: "history" },
  { id: "profile", label: "Profile", icon: "user" },
];

  return (
    <View style={styles.bottomNav}>
      {tabs.map((tab) => {
        const selected = active === tab.id;
        return (
          <TouchableOpacity
            key={tab.id}
            style={styles.navItem}
            onPress={() => onChange(tab.id)}
            activeOpacity={0.75}
          >
            <View style={[styles.navIconWrap, selected && styles.navIconActive]}>
              <Icon
                name={tab.icon}
                size={21}
                color={selected ? C.white : "#819188"}
              />
            </View>
            <Text style={[styles.navLabel, selected && styles.navLabelActive]}>
              {tab.label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

// --------------------------------------------------
// MAIN DASHBOARD
// --------------------------------------------------

function VendorDashboard({ vendor, onLogout, logoutLoading }) {
  const [activeTab, setActiveTab] = useState("home");

  const renderScreen = () => {
    switch (activeTab) {
      case "purchase":
  return (
    <PurchaseScreen
      vendorId={vendor.vendor_id}
      onBack={() => setActiveTab("home")}
    />
  );
      case "inventory":
  return <InventoryScreen vendorId={vendor.vendor_id} />;
      case "transactions":
        return <TransactionsScreen />;
      case "profile":
        return (
          <ProfileScreen
            vendor={vendor}
            onLogout={onLogout}
            loading={logoutLoading}
          />
        );
      default:
        return <HomeScreen vendor={vendor} />;
    }
  };

  return (
    <SafeAreaView style={styles.dashboardSafeArea}>
      <StatusBar backgroundColor={C.bg} barStyle="dark-content" />
      <View style={{ flex: 1 }}>
        {renderScreen()}
        <BottomNavigation active={activeTab} onChange={setActiveTab} />
      </View>
    </SafeAreaView>
  );
}
  


function PurchaseScreen({ onBack, vendorId }) {
  const [fishTypes, setFishTypes] = React.useState([]);
  const [fishId, setFishId] = React.useState("");
  const [quantity, setQuantity] = React.useState("");
  const [price, setPrice] = React.useState("");
  const [purchaseDate, setPurchaseDate] = React.useState(
    new Date().toISOString().slice(0, 10)
  );
  const [loading, setLoading] = React.useState(false);
  const [message, setMessage] = React.useState("");

  

  React.useEffect(() => {
    fetch(`${API_BASE}/api/fish-types`)
      .then(response => response.json())
      .then(data => {
        if (data.success) {
          setFishTypes(data.fish_types);
        } else {
          setMessage("Unable to load fish catalogue.");
        }
      })
      .catch(() => setMessage("Cannot connect to MatsyaMitra server."));
  }, []);

  const total = Number(quantity || 0) * Number(price || 0);

 
async function savePurchase() {
  if (!fishId || !quantity || !price || !purchaseDate) {
    setMessage("Please complete all purchase details.");
    return;
  }

  if (Number(quantity) <= 0 || Number(price) <= 0) {
    setMessage("Quantity and price must be greater than zero.");
    return;
  }

  setLoading(true);
  setMessage("");

  try {
    const token = await SecureStore.getItemAsync("matsyamitra_token");

    if (!token) {
      throw new Error("Session expired. Please log in again.");
    }

    const response = await fetch(`${API_BASE}/api/purchases`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        fish_id: Number(fishId),
        quantity: Number(quantity),
        price_per_kg: Number(price),
        purchase_date: purchaseDate,
      }),
    });

    const data = await response.json();

    if (!response.ok || !data.success) {
      throw new Error(data.message || "Purchase could not be saved.");
    }

    setMessage(`Purchase saved successfully! ID: ${data.purchase_id}`);
    setFishId("");
    setQuantity("");
    setPrice("");

  } catch (error) {
    setMessage(error.message || "Unable to save purchase.");
  } finally {
    setLoading(false);
  }
}


  return (
    <ScrollView style={{ flex: 1, backgroundColor: "#F7F6EF" }}
      contentContainerStyle={{ padding: 20, paddingBottom: 40 }}>

      <TouchableOpacity onPress={onBack} style={{ marginBottom: 20 }}>
        <Text style={{ color: "#176B50", fontSize: 16 }}>← Back to Dashboard</Text>
      </TouchableOpacity>

      <Text style={{ fontSize: 27, fontWeight: "800", color: "#174D3C" }}>
        Record Purchase
      </Text>
      <Text style={{ color: "#718078", marginTop: 6, marginBottom: 24 }}>
        Add the fish you purchased today.
      </Text>

      <Text style={purchaseLabel}>Select Fish</Text>
      <View style={purchaseInput}>
        <Picker
          selectedValue={fishId}
          onValueChange={value => setFishId(value)}
        >
          <Picker.Item label="Choose fish type" value="" />
          {fishTypes.map(fish => (
            <Picker.Item
              key={fish.fish_id}
              label={`${fish.english_name} • ${fish.kannada_name || ""}`}
              value={String(fish.fish_id)}
            />
          ))}
        </Picker>
      </View>

      <Text style={purchaseLabel}>Quantity (kg)</Text>
      <TextInput
        style={purchaseInput}
        placeholder="Enter quantity"
        keyboardType="decimal-pad"
        value={quantity}
        onChangeText={setQuantity}
      />

      <Text style={purchaseLabel}>Purchase Price per kg (₹)</Text>
      <TextInput
        style={purchaseInput}
        placeholder="Enter price"
        keyboardType="decimal-pad"
        value={price}
        onChangeText={setPrice}
      />

      <Text style={purchaseLabel}>Purchase Date</Text>
      <TextInput
        style={purchaseInput}
        value={purchaseDate}
        onChangeText={setPurchaseDate}
        placeholder="YYYY-MM-DD"
      />

      <View style={{
        backgroundColor: "#E5F1E9",
        padding: 18,
        borderRadius: 14,
        marginTop: 18,
        marginBottom: 20
      }}>
        <Text style={{ color: "#527262", fontSize: 14 }}>Total Purchase Cost</Text>
        <Text style={{ color: "#174D3C", fontSize: 29, fontWeight: "800" }}>
          ₹{total.toFixed(2)}
        </Text>
      </View>

      {message ? (
        <Text style={{ color: message.includes("successfully") ? "#176B50" : "#B54738", marginBottom: 14 }}>
          {message}
        </Text>
      ) : null}

      <TouchableOpacity
        onPress={savePurchase}
        disabled={loading}
        style={{
          backgroundColor: "#176B50",
          padding: 17,
          borderRadius: 14,
          alignItems: "center",
          opacity: loading ? 0.6 : 1
        }}
      >
        <Text style={{ color: "#FFFFFF", fontWeight: "700", fontSize: 16 }}>
          {loading ? "Saving..." : "Save Purchase"}
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const purchaseLabel = {
  color: "#244D3D",
  fontWeight: "700",
  marginBottom: 8,
  marginTop: 16
};

const purchaseInput = {
  backgroundColor: "#FFFFFF",
  borderWidth: 1,
  borderColor: "#DCE5DD",
  borderRadius: 12,
  paddingHorizontal: 12,
  paddingVertical: 10,
  fontSize: 15
};

// --------------------------------------------------
// MAIN APP / REGISTRATION
// --------------------------------------------------

// --------------------------------------------------
// MAIN APP / AUTHENTICATION / REGISTRATION
// --------------------------------------------------

export default function App() {
  const [language, setLanguage] = useState("Kannada");

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [location, setLocation] = useState("");

  const [otp, setOtp] = useState("");
  const [devOtp, setDevOtp] = useState("");

  const [loading, setLoading] = useState(false);
  const [logoutLoading, setLogoutLoading] = useState(false);
  const [authChecking, setAuthChecking] = useState(true);

  const [message, setMessage] = useState("");
  const [currentScreen, setCurrentScreen] = useState("loading");

  const [registeredVendor, setRegisteredVendor] = useState(null);
  const [sessionToken, setSessionToken] = useState(null);

  const t = translations[language];

  // -----------------------------------------------
  // RESTORE SAVED LOGIN SESSION
  // -----------------------------------------------

  useEffect(() => {
    const restoreSession = async () => {
      try {
        const savedToken = await SecureStore.getItemAsync(
          "matsyamitra_token"
        );

        if (!savedToken) {
          setCurrentScreen("login");
          return;
        }

        const response = await fetch(`${API_BASE}/api/auth/me`, {
          headers: {
            Authorization: `Bearer ${savedToken}`,
          },
        });

        const data = await response.json();

        if (response.ok && data.status === "success") {
          setSessionToken(savedToken);
          setRegisteredVendor(data.vendor);
          setCurrentScreen("dashboard");
        } else if (response.status === 401) {
          await SecureStore.deleteItemAsync("matsyamitra_token");
          setCurrentScreen("login");
        } else {
          setMessage("Unable to verify your session. Please try again.");
          setCurrentScreen("login");
        }
      } catch (error) {
        setMessage("Cannot connect to the server. Please try again.");
        setCurrentScreen("login");
      } finally {
        setAuthChecking(false);
      }
    };

    restoreSession();
  }, []);

  // -----------------------------------------------
  // REGISTER NEW VENDOR
  // -----------------------------------------------

  const registerVendor = async () => {
    if (!name.trim() || !location.trim()) {
      setMessage("Please fill in all the fields.");
      return;
    }

    if (!/^[6-9]\d{9}$/.test(phone)) {
      setMessage("Please enter a valid 10-digit mobile number.");
      return;
    }

    setLoading(true);
    setMessage("");

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          vendor_name: name.trim(),
          phone,
          location: location.trim(),
          preferred_language: language,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        if (response.status === 409) {
          setCurrentScreen("login");
          throw new Error(
            "This number is already registered. Please log in."
          );
        }

        throw new Error(data.message || "Registration failed.");
      }

      // Registration does not automatically log in.
      // The vendor must verify their phone using OTP.

      setOtp("");
      setDevOtp("");
      setMessage("Registration successful! Please log in with your phone number.");
      setCurrentScreen("login");
    } catch (error) {
      setMessage(error.message || "Unable to connect to the server.");
    } finally {
      setLoading(false);
    }
  };

  // -----------------------------------------------
  // REQUEST OTP
  // -----------------------------------------------

  const requestOTP = async () => {
    if (!/^[6-9]\d{9}$/.test(phone)) {
      setMessage("Enter a valid 10-digit mobile number.");
      return;
    }

    setLoading(true);
    setMessage("");
    setDevOtp("");

    try {
      const response = await fetch(
        `${API_BASE}/api/auth/request-otp`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ phone }),
        }
      );

      const data = await response.json();

      if (!response.ok || data.status !== "success") {
        throw new Error(data.message || "Unable to send OTP.");
      }

      setDevOtp(data.dev_otp ? String(data.dev_otp) : "");
      setOtp("");
      setCurrentScreen("otp");
      setMessage("OTP requested successfully.");
    } catch (error) {
      setMessage(error.message || "Unable to connect to the server.");
    } finally {
      setLoading(false);
    }
  };

  // -----------------------------------------------
  // VERIFY OTP AND CREATE SESSION
  // -----------------------------------------------

  const verifyOTP = async () => {
    if (!/^\d{6}$/.test(otp)) {
      setMessage("Please enter the 6-digit OTP.");
      return;
    }

    setLoading(true);
    setMessage("");

    try {
      const response = await fetch(
        `${API_BASE}/api/auth/verify-otp`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            phone,
            otp,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok || data.status !== "success") {
        throw new Error(data.message || "OTP verification failed.");
      }

      if (!data.token || !data.vendor) {
        throw new Error("Invalid login response from server.");
      }

      await SecureStore.setItemAsync(
        "matsyamitra_token",
        data.token
      );

      setSessionToken(data.token);
      setRegisteredVendor(data.vendor);
      setOtp("");
      setDevOtp("");
      setMessage("");
      setCurrentScreen("dashboard");
    } catch (error) {
      setMessage(error.message || "Unable to verify OTP.");
    } finally {
      setLoading(false);
    }
  };

  // -----------------------------------------------
  // LOGOUT
  // -----------------------------------------------

  const logout = async () => {
    if (!sessionToken) {
      return;
    }

    setLogoutLoading(true);
    setMessage("");

    try {
      const response = await fetch(
        `${API_BASE}/api/auth/logout`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${sessionToken}`,
          },
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Logout failed.");
      }

      await SecureStore.deleteItemAsync("matsyamitra_token");

      setSessionToken(null);
      setRegisteredVendor(null);
      setOtp("");
      setDevOtp("");
      setPhone("");
      setMessage("You have logged out successfully.");
      setCurrentScreen("login");
    } catch (error) {
      setMessage(error.message || "Unable to log out. Please try again.");
    } finally {
      setLogoutLoading(false);
    }
  };

  // -----------------------------------------------
  // LOADING SCREEN
  // -----------------------------------------------

  if (authChecking || currentScreen === "loading") {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={authStyles.center}>
          <BrandMark />
          <Text style={authStyles.brandTitle}>MatsyaMitra</Text>
          <Text style={authStyles.subtitle}>
            Checking your account...
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  // -----------------------------------------------
  // DASHBOARD
  // -----------------------------------------------

  if (currentScreen === "dashboard" && registeredVendor) {
    return (
      <VendorDashboard
        vendor={registeredVendor}
        onLogout={logout}
        logoutLoading={logoutLoading}
      />
    );
  }

  // -----------------------------------------------
  // COMMON AUTH SCREEN HEADER
  // -----------------------------------------------

  const AuthHeader = () => (
    <>
      <View style={styles.backgroundCircle} />

      <View style={styles.header}>
        <View style={styles.brand}>
          <BrandMark />
          <Text style={styles.brandText}>
            Matsya<Text style={styles.brandHighlight}>Mitra</Text>
          </Text>
        </View>
        <Text style={styles.headerCaption}>OUR COAST</Text>
      </View>
    </>
  );

  // -----------------------------------------------
  // OTP SCREEN
  // -----------------------------------------------

  if (currentScreen === "otp") {
    return (
      <SafeAreaView style={styles.safeArea}>
        <StatusBar backgroundColor={C.bg} barStyle="dark-content" />

        <KeyboardAvoidingView
          style={{ flex: 1 }}
          behavior={Platform.OS === "ios" ? "padding" : undefined}
        >
          <ScrollView
            contentContainerStyle={styles.scrollContent}
            keyboardShouldPersistTaps="handled"
          >
            <AuthHeader />

            <View style={authStyles.card}>
              <Text style={authStyles.eyebrow}>PHONE VERIFICATION</Text>

              <Text style={authStyles.title}>Verify your number</Text>

              <Text style={authStyles.subtitle}>
                Enter the six-digit OTP for {phone}.
              </Text>

              <Text style={styles.label}>One-time password</Text>

              <TextInput
                style={styles.input}
                placeholder="Enter 6-digit OTP"
                placeholderTextColor="#A0ADA6"
                keyboardType="number-pad"
                maxLength={6}
                value={otp}
                onChangeText={(value) =>
                  setOtp(value.replace(/\D/g, ""))
                }
              />

              {devOtp ? (
                <View style={authStyles.devBox}>
                  <Text style={authStyles.devLabel}>
                    DEVELOPMENT OTP
                  </Text>
                  <Text style={authStyles.devCode}>{devOtp}</Text>
                  <Text style={authStyles.devHint}>
                    Testing only. Real SMS delivery is not connected yet.
                  </Text>
                </View>
              ) : null}

              {message ? (
                <Text style={styles.message}>{message}</Text>
              ) : null}

              <TouchableOpacity
                style={[styles.button, loading && { opacity: 0.6 }]}
                onPress={verifyOTP}
                disabled={loading}
              >
                <Text style={styles.buttonText}>
                  {loading ? "Verifying..." : "Verify and log in"}
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={requestOTP}
                disabled={loading}
                style={authStyles.secondaryButton}
              >
                <Text style={authStyles.secondaryText}>
                  Resend OTP
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() => {
                  setCurrentScreen("login");
                  setOtp("");
                  setDevOtp("");
                  setMessage("");
                }}
                style={authStyles.secondaryButton}
              >
                <Text style={authStyles.secondaryText}>
                  Change phone number
                </Text>
              </TouchableOpacity>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    );
  }

  // -----------------------------------------------
  // LOGIN SCREEN
  // -----------------------------------------------

  if (currentScreen === "login") {
    return (
      <SafeAreaView style={styles.safeArea}>
        <StatusBar backgroundColor={C.bg} barStyle="dark-content" />

        <KeyboardAvoidingView
          style={{ flex: 1 }}
          behavior={Platform.OS === "ios" ? "padding" : undefined}
        >
          <ScrollView
            contentContainerStyle={styles.scrollContent}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
          >
            <AuthHeader />

            <View style={authStyles.card}>
              <Text style={authStyles.eyebrow}>WELCOME BACK</Text>

              <Text style={authStyles.title}>Log in to MatsyaMitra</Text>

              <Text style={authStyles.subtitle}>
                Enter your registered mobile number to receive an OTP.
              </Text>

              <Text style={styles.label}>Mobile number</Text>

              <TextInput
                style={styles.input}
                placeholder="10-digit mobile number"
                placeholderTextColor="#A0ADA6"
                keyboardType="number-pad"
                maxLength={10}
                value={phone}
                onChangeText={(value) =>
                  setPhone(value.replace(/\D/g, ""))
                }
              />

              {message ? (
                <Text style={styles.message}>{message}</Text>
              ) : null}

              <TouchableOpacity
                style={[styles.button, loading && { opacity: 0.6 }]}
                onPress={requestOTP}
                disabled={loading}
              >
                <Text style={styles.buttonText}>
                  {loading ? "Please wait..." : "Continue with OTP  →"}
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() => {
                  setCurrentScreen("register");
                  setMessage("");
                }}
                style={authStyles.secondaryButton}
              >
                <Text style={authStyles.secondaryText}>
                  New vendor? Register here
                </Text>
              </TouchableOpacity>
            </View>

            <Text style={styles.footer}>
              BUILT FOR COASTAL KARNATAKA
            </Text>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    );
  }

  // -----------------------------------------------
  // REGISTRATION SCREEN
  // -----------------------------------------------

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar backgroundColor={C.bg} barStyle="dark-content" />

      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <AuthHeader />

          <View style={styles.languageSection}>
            {["Kannada", "Tulu", "English"].map((item) => (
              <TouchableOpacity
                key={item}
                style={[
                  styles.languageChip,
                  language === item && styles.languageActive,
                ]}
                onPress={() => setLanguage(item)}
              >
                <Text
                  style={[
                    styles.languageText,
                    language === item && styles.languageActiveText,
                  ]}
                >
                  {item === "Kannada" ? "ಕನ್ನಡ" : item}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <View style={styles.welcome}>
            <Text style={styles.eyebrow}>
              MADE FOR COASTAL FISH VENDORS
            </Text>
            <Text style={styles.heading}>{t.tagline}</Text>
            <Text style={styles.intro}>{t.intro}</Text>
          </View>

          <FishIllustration />

          <View style={styles.features}>
            {t.features.map(([icon, title, description]) => (
              <View style={styles.feature} key={title}>
                <FeatureIcon type={icon} />
                <View style={{ flex: 1 }}>
                  <Text style={styles.featureTitle}>{title}</Text>
                  <Text style={styles.featureDescription}>
                    {description}
                  </Text>
                </View>
              </View>
            ))}
          </View>

          <View style={styles.card}>
            <Text style={styles.cardEyebrow}>
              ಮೊದಲು ಹೆಜ್ಜೆ · GET STARTED
            </Text>

            <Text style={styles.cardTitle}>
              ನೋಂದಣಿ / Registration
            </Text>

            <Text style={styles.cardSubtitle}>
              Let's get your fish business set up.
            </Text>

            <Text style={styles.label}>{t.name}</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter your name"
              placeholderTextColor="#A0ADA6"
              value={name}
              onChangeText={setName}
            />

            <Text style={styles.label}>{t.phone}</Text>
            <TextInput
              style={styles.input}
              placeholder="10-digit mobile number"
              placeholderTextColor="#A0ADA6"
              keyboardType="number-pad"
              maxLength={10}
              value={phone}
              onChangeText={(value) =>
                setPhone(value.replace(/\D/g, ""))
              }
            />

            <Text style={styles.label}>{t.location}</Text>
            <TextInput
              style={styles.input}
              placeholder="e.g. Mangaluru, Malpe, Ullal"
              placeholderTextColor="#A0ADA6"
              value={location}
              onChangeText={setLocation}
            />

            <Text style={styles.label}>{t.language}</Text>

            <View style={styles.selectedLanguage}>
              <Text style={styles.selectedLanguageText}>
                {language === "Kannada"
                  ? "ಕನ್ನಡ — Kannada"
                  : language}
              </Text>
            </View>

            <TouchableOpacity
              style={[styles.button, loading && { opacity: 0.6 }]}
              onPress={registerVendor}
              disabled={loading}
            >
              <Text style={styles.buttonText}>
                {loading ? "Please wait..." : `${t.button}  →`}
              </Text>
            </TouchableOpacity>

            {message ? (
              <Text style={styles.message}>{message}</Text>
            ) : null}

            <TouchableOpacity
              onPress={() => {
                setCurrentScreen("login");
                setMessage("");
              }}
              style={authStyles.secondaryButton}
            >
              <Text style={authStyles.secondaryText}>
                Already registered? Log in
              </Text>
            </TouchableOpacity>

            <View style={styles.privacy}>
              <Text style={styles.privacyText}>
                Your details are used to set up your MatsyaMitra account.
              </Text>
            </View>
          </View>

          <Text style={styles.footer}>
            BUILT FOR COASTAL KARNATAKA
          </Text>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}


const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: C.bg },
  dashboardSafeArea: { flex: 1, backgroundColor: C.bg },
  scrollContent: { paddingBottom: 35 },
  dashboardContent: { padding: 20, paddingBottom: 35 },
  pageContent: { padding: 22, paddingBottom: 35 },

  backgroundCircle: {
    position: "absolute",
    width: 300,
    height: 300,
    borderRadius: 150,
    backgroundColor: C.greenLight,
    top: -190,
    right: -100,
  },
  header: {
    paddingHorizontal: 22,
    paddingTop: 18,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  headerCaption: {
    color: C.muted,
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 1.5,
  },

  brand: { flexDirection: "row", alignItems: "center", gap: 9 },
  brandMark: {
    width: 48,
    height: 48,
    borderRadius: 16,
    backgroundColor: C.greenLight,
    alignItems: "center",
    justifyContent: "center",
  },
  brandText: { fontSize: 23, fontWeight: "800", color: C.text },
  brandHighlight: { color: C.green },

  languageSection: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 10,
    marginTop: 22,
  },
  languageChip: {
    paddingHorizontal: 17,
    paddingVertical: 9,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: C.border,
    backgroundColor: C.white,
  },
  languageActive: { backgroundColor: C.green, borderColor: C.green },
  languageText: { color: C.text, fontSize: 12, fontWeight: "600" },
  languageActiveText: { color: C.white },

  welcome: { paddingHorizontal: 24, marginTop: 27 },
  eyebrow: {
    fontSize: 10,
    fontWeight: "800",
    color: C.green,
    letterSpacing: 1.4,
  },
  heading: {
    fontSize: 26,
    fontWeight: "800",
    color: C.text,
    lineHeight: 35,
    marginTop: 10,
  },
  intro: {
    color: C.muted,
    fontSize: 13,
    lineHeight: 21,
    marginTop: 9,
  },

  illustration: {
    height: 220,
    marginHorizontal: 22,
    marginTop: 22,
    backgroundColor: "#E5F0E7",
    borderRadius: 22,
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
  },
  sun: {
    position: "absolute",
    width: 55,
    height: 55,
    borderRadius: 28,
    backgroundColor: "#F1CF8B",
    top: 20,
    right: 40,
  },
  birdOne: { position: "absolute", top: 28, left: 28 },
  illustrationGround: {
    position: "absolute",
    bottom: 0,
    height: 35,
    width: "100%",
    backgroundColor: "#B9D7C0",
  },
  illustrationTitle: {
    color: C.greenDark,
    fontWeight: "800",
    fontSize: 14,
    marginTop: 4,
  },
  illustrationSubtitle: {
    color: C.muted,
    fontSize: 10,
    marginTop: 4,
  },

  features: { paddingHorizontal: 23, marginTop: 24, gap: 17 },
  feature: { flexDirection: "row", alignItems: "center", gap: 13 },
  featureIcon: {
    width: 43,
    height: 43,
    borderRadius: 14,
    backgroundColor: C.greenLight,
    alignItems: "center",
    justifyContent: "center",
  },
  featureTitle: { color: C.text, fontSize: 14, fontWeight: "800" },
  featureDescription: {
    color: C.muted,
    fontSize: 11,
    marginTop: 4,
    lineHeight: 17,
  },

  card: {
    backgroundColor: C.white,
    marginHorizontal: 20,
    marginTop: 27,
    padding: 22,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: C.border,
    elevation: 3,
  },
  cardEyebrow: {
    color: C.green,
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 1,
  },
  cardTitle: {
    color: C.text,
    fontSize: 22,
    fontWeight: "800",
    marginTop: 12,
  },
  cardSubtitle: { color: C.muted, fontSize: 12, marginTop: 7, marginBottom: 15 },
  label: {
    color: C.text,
    fontSize: 12,
    fontWeight: "700",
    marginTop: 16,
    marginBottom: 8,
  },
  input: {
    backgroundColor: "#FAFCF9",
    borderWidth: 1,
    borderColor: C.border,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 13,
    color: C.text,
    fontSize: 14,
  },
  selectedLanguage: {
    backgroundColor: C.greenPale,
    borderRadius: 12,
    padding: 14,
  },
  selectedLanguageText: { color: C.green, fontWeight: "700" },
  button: {
    backgroundColor: C.green,
    padding: 16,
    borderRadius: 13,
    alignItems: "center",
    marginTop: 23,
  },
  buttonText: { color: C.white, fontSize: 14, fontWeight: "800" },
  message: {
    color: C.red,
    fontSize: 12,
    marginTop: 12,
    textAlign: "center",
  },
  privacy: { marginTop: 17, alignItems: "center" },
  privacyText: { color: C.muted, fontSize: 10, textAlign: "center" },
  footer: {
    textAlign: "center",
    color: C.muted,
    fontSize: 9,
    fontWeight: "800",
    letterSpacing: 1.5,
    marginTop: 25,
    marginBottom: 20,
  },

  dashboardHeader: {
    backgroundColor: C.white,
    padding: 20,
    borderRadius: 20,
    marginBottom: 22,
  },
  headerTopRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  dateBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    backgroundColor: C.greenLight,
    padding: 9,
    borderRadius: 20,
  },
  dateText: { color: C.green, fontSize: 9, fontWeight: "800" },
  greetingSmall: {
    color: C.green,
    fontSize: 9,
    fontWeight: "800",
    letterSpacing: 1.2,
    marginTop: 25,
  },
  greeting: { color: C.text, fontSize: 23, fontWeight: "800", marginTop: 7 },
  greetingSub: { color: C.muted, fontSize: 12, marginTop: 6 },
  overviewHeading: { marginBottom: 15 },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  sectionTitle: { color: C.text, fontSize: 16, fontWeight: "800" },
  sectionSubtitle: { color: C.muted, fontSize: 11, marginTop: 5 },
  sectionAction: { color: C.green, fontSize: 12, fontWeight: "700" },

  statsGrid: { flexDirection: "row", flexWrap: "wrap", gap: 12 },
  statCard: {
    width: "48%",
    flexGrow: 1,
    backgroundColor: C.white,
    borderRadius: 17,
    padding: 15,
    borderWidth: 1,
    borderColor: C.border,
  },
  statCardDark: { backgroundColor: C.greenDark },
  statTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  statIcon: {
    width: 38,
    height: 38,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  statSubtitle: { color: C.muted, fontSize: 9 },
  statTitle: { color: C.muted, fontSize: 11, marginTop: 15 },
  statValue: { color: C.text, fontSize: 21, fontWeight: "800", marginTop: 5 },

  chartCard: {
    backgroundColor: C.white,
    padding: 17,
    borderRadius: 18,
    marginTop: 20,
    borderWidth: 1,
    borderColor: C.border,
  },
  chartTag: { backgroundColor: C.greenLight, padding: 7, borderRadius: 8 },
  chartTagText: { color: C.green, fontSize: 9, fontWeight: "800" },
  chartArea: { marginTop: 15 },
  chartLabels: { flexDirection: "row", justifyContent: "space-around" },
  chartLabel: { color: C.muted, fontSize: 10 },
  demoNotice: { color: C.muted, fontSize: 10, marginTop: 12, lineHeight: 15 },

  inventoryCard: {
    backgroundColor: C.white,
    padding: 17,
    borderRadius: 18,
    marginTop: 20,
    borderWidth: 1,
    borderColor: C.border,
  },
  inventoryTop: { flexDirection: "row", alignItems: "center", gap: 12 },
  inventoryIcon: {
    backgroundColor: C.greenLight,
    padding: 10,
    borderRadius: 12,
  },
  inventoryTitle: { color: C.text, fontWeight: "800", fontSize: 14 },
  inventorySubtitle: { color: C.muted, fontSize: 10, marginTop: 4 },
  inventoryDivider: { height: 1, backgroundColor: C.border, marginVertical: 15 },
  emptyTitle: { color: C.text, fontWeight: "700", fontSize: 13 },
  emptyText: { color: C.muted, fontSize: 11, lineHeight: 17, marginTop: 5 },

  quickInfoCard: {
    backgroundColor: C.white,
    borderRadius: 17,
    padding: 17,
    marginTop: 18,
  },
  quickInfoLabel: { color: C.muted, fontSize: 9, fontWeight: "800" },
  quickInfoName: { color: C.text, fontSize: 17, fontWeight: "800", marginTop: 8 },
  quickInfoRow: { flexDirection: "row", alignItems: "center", gap: 8, marginTop: 10 },
  quickInfoText: { color: C.muted, fontSize: 11 },
  dashboardFooter: {
    color: C.muted,
    textAlign: "center",
    fontSize: 9,
    letterSpacing: 1.2,
    marginTop: 24,
  },

  pageEyebrow: { color: C.green, fontSize: 10, fontWeight: "800", letterSpacing: 1.4 },
  pageTitle: { color: C.text, fontSize: 27, fontWeight: "800", marginTop: 9 },
  pageDescription: { color: C.muted, fontSize: 12, lineHeight: 19, marginTop: 7, marginBottom: 23 },
  emptyPageCard: {
    backgroundColor: C.white,
    borderRadius: 18,
    padding: 22,
    alignItems: "center",
    marginTop: 15,
    borderWidth: 1,
    borderColor: C.border,
  },
  emptyIllustration: {
    width: 75,
    height: 75,
    borderRadius: 25,
    backgroundColor: C.greenLight,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16,
  },
  emptyPageTitle: { color: C.text, fontSize: 16, fontWeight: "800" },
  emptyPageText: { color: C.muted, fontSize: 12, textAlign: "center", lineHeight: 19, marginTop: 8 },
  transactionSummary: {
    backgroundColor: C.greenDark,
    padding: 20,
    borderRadius: 17,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  transactionSummaryLabel: { color: "#C6DED2", fontSize: 11 },
  transactionSummaryValue: { color: C.white, fontSize: 25, fontWeight: "800", marginTop: 7 },
  comingSoonBadge: { backgroundColor: C.greenLight, padding: 9, borderRadius: 9, marginTop: 17 },
  comingSoonText: { color: C.green, fontSize: 9, fontWeight: "800" },

  profileCard: {
    backgroundColor: C.white,
    borderRadius: 20,
    padding: 20,
    alignItems: "center",
    borderWidth: 1,
    borderColor: C.border,
  },
  profileAvatar: {
    width: 70,
    height: 70,
    borderRadius: 25,
    backgroundColor: C.greenLight,
    alignItems: "center",
    justifyContent: "center",
  },
  profileName: { color: C.text, fontSize: 19, fontWeight: "800", marginTop: 12 },
  profileRole: { color: C.muted, fontSize: 11, marginTop: 4 },
  profileDivider: { height: 1, backgroundColor: C.border, width: "100%", marginVertical: 20 },
  profileRow: { flexDirection: "row", alignItems: "center", width: "100%", gap: 12, marginBottom: 17 },
  profileRowIcon: {
    width: 36,
    height: 36,
    borderRadius: 11,
    backgroundColor: C.greenLight,
    alignItems: "center",
    justifyContent: "center",
  },
  profileRowLabel: { color: C.muted, fontSize: 10 },
  profileRowValue: { color: C.text, fontSize: 13, fontWeight: "700", marginTop: 3 },
  profileNote: { color: C.muted, fontSize: 10, textAlign: "center", marginTop: 18 },

  bottomNav: {
    flexDirection: "row",
    backgroundColor: C.white,
    borderTopWidth: 1,
    borderTopColor: C.border,
    paddingTop: 8,
    paddingBottom: Platform.OS === "ios" ? 18 : 8,
  },
  navItem: { flex: 1, alignItems: "center", justifyContent: "center" },
  navIconWrap: { padding: 7, borderRadius: 12 },
  navIconActive: { backgroundColor: C.green },
  navLabel: { color: C.muted, fontSize: 9, marginTop: 3 },
  navLabelActive: { color: C.green, fontWeight: "800" },
});


// --------------------------------------------------
// AUTHENTICATION STYLES
// --------------------------------------------------

const authStyles = StyleSheet.create({
  center: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  brandTitle: {
    fontSize: 26,
    fontWeight: "800",
    color: C.text,
    marginTop: 12,
  },
  card: {
    backgroundColor: C.white,
    borderRadius: 23,
    padding: 23,
    borderWidth: 1,
    borderColor: C.border,
    elevation: 4,
    shadowColor: "#244F3B",
    shadowOpacity: 0.07,
    shadowRadius: 15,
    shadowOffset: { width: 0, height: 7 },
    marginTop: 25,
  },
  eyebrow: {
    fontSize: 10,
    color: C.green,
    fontWeight: "800",
    letterSpacing: 1.5,
  },
  title: {
    fontSize: 25,
    fontWeight: "800",
    color: C.text,
    marginTop: 12,
  },
  subtitle: {
    fontSize: 13,
    color: C.muted,
    lineHeight: 21,
    marginTop: 9,
    marginBottom: 25,
  },
  secondaryButton: {
    padding: 14,
    alignItems: "center",
    marginTop: 8,
  },
  secondaryText: {
    color: C.green,
    fontSize: 13,
    fontWeight: "700",
  },
  devBox: {
    backgroundColor: "#FFF4DD",
    padding: 15,
    borderRadius: 12,
    marginBottom: 18,
    alignItems: "center",
  },
  devLabel: {
    fontSize: 10,
    fontWeight: "800",
    color: "#956B30",
    letterSpacing: 1.2,
  },
  devCode: {
    fontSize: 27,
    fontWeight: "800",
    color: "#79521E",
    letterSpacing: 5,
    marginVertical: 7,
  },
  devHint: {
    fontSize: 10,
    color: "#856D49",
    textAlign: "center",
  },
});


