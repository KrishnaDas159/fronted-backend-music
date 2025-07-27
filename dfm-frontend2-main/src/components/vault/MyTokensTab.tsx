import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, ArrowUpRight } from "lucide-react";

export function MyTokensTab() {
  const { userId } = useParams(); 
  const [tokens, setTokens] = useState([]);

  useEffect(() => {
    const fetchTokens = async () => {
      try {
        const response = await fetch(`http://localhost:3000/api/vaults/${userId}/nfts`);
        const data = await response.json();

        if (!userId) {
          console.warn("User ID not found in URL params");
          return;
        }

        const formattedTokens = (data[userId] || []).map((item) => ({
          id: item.id,
          image: item.cover,
          songTitle: item.title,
          artist: item.artist,
          tokensOwned: item.owned,
          currentValue: item.earnings,
          change: "5.2%", // Replace with dynamic value if needed
        }));

        setTokens(formattedTokens);
      } catch (error) {
        console.error("Failed to fetch vaults:", error);
      }
    };

    fetchTokens();
  }, [userId]);

  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {tokens.map((token) => (
          <Card key={token.id} className="glass-panel hover-scale group cursor-pointer">
            <div className="p-6 space-y-4">
              <div className="flex items-center space-x-4">
                <img
                  src={token.image}
                  alt={token.songTitle}
                  className="w-16 h-16 rounded-xl object-cover"
                />
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-lg text-foreground truncate">
                    {token.songTitle}
                  </h3>
                  <p className="text-muted-foreground">{token.artist}</p>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Tokens Owned</span>
                  <Badge variant="secondary" className="font-medium">
                    {token.tokensOwned}
                  </Badge>
                </div>

                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Current Value</span>
                  <span className="font-semibold text-lg">{token.currentValue}</span>
                </div>

                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">24h Change</span>
                  <div className="flex items-center space-x-1 text-emerald-600">
                    <TrendingUp className="w-4 h-4" />
                    <span className="font-medium">{token.change}</span>
                  </div>
                </div>
              </div>

              <div className="pt-2 border-t border-border">
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full glow-golden"
                >
                  <ArrowUpRight className="w-4 h-4 mr-2" />
                  View Details
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
